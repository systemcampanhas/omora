import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";

const evidenceDir = new URL("./", import.meta.url).pathname;
const chromeProfile = await mkdtemp(path.join(tmpdir(), "ormora-chrome-"));
const port = 9224;
const chrome = spawn("/usr/bin/google-chrome", [
  "--headless=new",
  "--disable-gpu",
  "--no-sandbox",
  `--remote-debugging-port=${port}`,
  `--user-data-dir=${chromeProfile}`,
  "about:blank",
], { stdio: "ignore" });

async function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchJson(url, options) {
  const response = await fetch(url, options);
  if (!response.ok) {
    throw new Error(`${url} returned ${response.status}`);
  }
  return response.json();
}

async function waitForBrowser() {
  for (let attempt = 0; attempt < 80; attempt += 1) {
    try {
      return await fetchJson(`http://127.0.0.1:${port}/json/version`);
    } catch {
      await sleep(100);
    }
  }
  throw new Error("Chrome DevTools endpoint did not start.");
}

function createClient(webSocketDebuggerUrl) {
  const ws = new WebSocket(webSocketDebuggerUrl);
  let id = 0;
  const pending = new Map();

  ws.addEventListener("message", (event) => {
    const message = JSON.parse(event.data);
    if (!message.id || !pending.has(message.id)) return;
    const { resolve, reject } = pending.get(message.id);
    pending.delete(message.id);
    if (message.error) reject(new Error(message.error.message));
    else resolve(message.result);
  });

  return new Promise((resolve, reject) => {
    ws.addEventListener("open", () => {
      resolve({
        send(method, params = {}) {
          id += 1;
          ws.send(JSON.stringify({ id, method, params }));
          return new Promise((resolveCommand, rejectCommand) => {
            pending.set(id, {
              resolve: resolveCommand,
              reject: rejectCommand,
            });
          });
        },
        close() {
          ws.close();
        },
      });
    });
    ws.addEventListener("error", reject);
  });
}

async function createPageClient() {
  await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, {
    method: "PUT",
  });
  const pages = await fetchJson(`http://127.0.0.1:${port}/json`);
  const page = pages.find((entry) => entry.type === "page");
  if (!page) throw new Error("No Chrome page target was available.");
  const client = await createClient(page.webSocketDebuggerUrl);
  await client.send("Page.enable");
  await client.send("Runtime.enable");
  return client;
}

async function waitForReady(client) {
  await client.send("Runtime.evaluate", {
    awaitPromise: true,
    expression: `
      new Promise((resolve) => {
        const done = () => requestAnimationFrame(() => requestAnimationFrame(resolve));
        if (document.readyState === "complete") done();
        else window.addEventListener("load", done, { once: true });
      })
    `,
  });
  await sleep(900);
}

async function capture(client, scenario) {
  await client.send("Emulation.setDeviceMetricsOverride", {
    width: scenario.width,
    height: scenario.height,
    deviceScaleFactor: 1,
    mobile: scenario.width < 768,
  });
  await client.send("Page.navigate", { url: scenario.url });
  await waitForReady(client);
  if (scenario.beforeCapture) {
    await client.send("Runtime.evaluate", {
      awaitPromise: true,
      expression: scenario.beforeCapture,
    });
    await sleep(350);
  }
  const metrics = await client.send("Runtime.evaluate", {
    returnByValue: true,
    expression: `
      ({
        viewport: "${scenario.width}x${scenario.height}",
        path: location.pathname + location.hash,
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
        hasHorizontalOverflow:
          document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
        menuExpanded:
          document.querySelector("[data-commercial-menu-button]")?.getAttribute("aria-expanded") ?? null,
        logoSrc:
          document.querySelector(".commercial-header__logo")?.getAttribute("src") ?? null,
      })
    `,
  });
  const screenshot = await client.send("Page.captureScreenshot", {
    format: "png",
    captureBeyondViewport: false,
    fromSurface: true,
  });
  await writeFile(
    path.join(evidenceDir, scenario.file),
    Buffer.from(screenshot.data, "base64"),
  );
  return { file: scenario.file, ...metrics.result.value };
}

const baseUrl = "http://127.0.0.1:3000";
const scenarios = [
  { file: "root-mobile-390x844.png", url: `${baseUrl}/`, width: 390, height: 844 },
  { file: "root-desktop-1440x900.png", url: `${baseUrl}/`, width: 1440, height: 900 },
  { file: "site-mobile-390x844.png", url: `${baseUrl}/site/`, width: 390, height: 844 },
  { file: "site-desktop-1440x900.png", url: `${baseUrl}/site/`, width: 1440, height: 900 },
  {
    file: "site-catalog-mobile-390x844.png",
    url: `${baseUrl}/site/`,
    width: 390,
    height: 844,
    beforeCapture:
      'document.querySelector("#colecao")?.scrollIntoView({ block: "start" });',
  },
  {
    file: "site-catalog-desktop-1440x900.png",
    url: `${baseUrl}/site/`,
    width: 1440,
    height: 900,
    beforeCapture:
      'document.querySelector("#colecao")?.scrollIntoView({ block: "start" });',
  },
  {
    file: "site-menu-mobile-open-390x844.png",
    url: `${baseUrl}/site/`,
    width: 390,
    height: 844,
    beforeCapture: 'document.querySelector("[data-commercial-menu-button]")?.click();',
  },
];

try {
  await mkdir(evidenceDir, { recursive: true });
  await waitForBrowser();
  const client = await createPageClient();
  const checks = [];
  for (const scenario of scenarios) {
    checks.push(await capture(client, scenario));
  }
  client.close();
  await writeFile(
    path.join(evidenceDir, "browser-checks.json"),
    `${JSON.stringify(checks, null, 2)}\n`,
  );
} finally {
  chrome.kill("SIGTERM");
  await sleep(500);
  await rm(chromeProfile, { recursive: true, force: true }).catch(() => {});
}
