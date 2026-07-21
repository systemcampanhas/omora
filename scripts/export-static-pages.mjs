import { existsSync, readdirSync } from "node:fs";
import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distDir = path.join(rootDir, "dist");
const clientDir = path.join(distDir, "client");
const staticDir = path.join(distDir, "static");
const workerPath = path.join(distDir, "server", "index.js");

if (!existsSync(workerPath)) {
  throw new Error("Build output not found. Run `npm run build` first.");
}

const workerUrl = pathToFileURL(workerPath);
workerUrl.searchParams.set("export", String(Date.now()));
const { default: worker } = await import(workerUrl.href);

async function assetFetch(request) {
  const url = new URL(request.url);
  const relativePath = decodeURIComponent(url.pathname).replace(/^\/+/, "");
  const assetPath = path.normalize(path.join(clientDir, relativePath));

  if (!assetPath.startsWith(clientDir)) {
    return new Response("Not found", { status: 404 });
  }

  if (!existsSync(assetPath)) {
    return new Response("Not found", { status: 404 });
  }

  return new Response(await readFile(assetPath));
}

function makeStaticHtml(html, assetPrefix, route) {
  const isSiteRoute = route.replace(/\/$/, "") === "/site";
  const bodyMatch = html.match(/<body([^>]*)>([\s\S]*?)<\/body>/i);
  if (!bodyMatch) {
    throw new Error("Rendered HTML did not contain a body.");
  }

  const bodyAttrs = bodyMatch[1]
    .replace(/__variable_geist_[a-z0-9]+/g, "")
    .replace(/__variable_geist_mono_[a-z0-9]+/g, "")
    .replace(/\s+/g, " ")
    .trim();

  let body = bodyMatch[2]
    .replace(/<script>self\.__VINEXT[\s\S]*?<\/script>/g, "")
    .replace(/<script id="_R_"[\s\S]*?<\/script>/g, "")
    .replace(/\s(src|href)="\//g, ` $1="${assetPrefix}`);

  const cssFile = existsSync(path.join(clientDir, "assets"))
    ? (readdirSync(path.join(clientDir, "assets")).find((file) =>
        /^index-.*\.css$/.test(file),
      ))
    : null;

  if (!cssFile) {
    throw new Error("Could not find built CSS asset.");
  }

  return `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${isSiteRoute ? "Ormora - Objetos com forma, funcao e identidade" : "Ormora - Estudo de Marketing e Identidade Visual"}</title>
  <meta name="description" content="${isSiteRoute ? "Pecas autorais e personalizadas, produzidas localmente em pequenas series." : "Posicionamento, identidade, oferta e plano de lancamento da Ormora."}">
  <link rel="icon" href="${assetPrefix}favicon.svg">
  <link rel="canonical" href="https://ormora.com.br${isSiteRoute ? "/site/" : "/"}">
  <link rel="stylesheet" href="${assetPrefix}assets/${cssFile}">
</head>
<body${bodyAttrs ? ` ${bodyAttrs}` : ""}>
${body}
</body>
</html>
`;
}

async function renderRoute(route, outputPath, assetPrefix) {
  const response = await worker.fetch(
    new Request(`http://localhost${route}`, {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: { fetch: assetFetch },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );

  if (response.status !== 200) {
    throw new Error(`Route ${route} returned ${response.status}.`);
  }

  const html = await response.text();
  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(outputPath, makeStaticHtml(html, assetPrefix, route));
}

await rm(staticDir, { recursive: true, force: true });
await mkdir(staticDir, { recursive: true });
await cp(path.join(clientDir, "assets"), path.join(staticDir, "assets"), {
  recursive: true,
});
await cp(path.join(rootDir, "public"), staticDir, { recursive: true });

await renderRoute("/", path.join(staticDir, "index.html"), "./");
await renderRoute("/site", path.join(staticDir, "site", "index.html"), "../");
await writeFile(path.join(staticDir, ".nojekyll"), "");

console.log(`Static export written to ${path.relative(rootDir, staticDir)}`);
