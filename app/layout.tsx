import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ormora — Estudo de Marketing e Identidade Visual",
  description:
    "Posicionamento, identidade, oferta e plano de lançamento da Ormora.",
  metadataBase: new URL("https://ormora.com.br"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Ormora — Estudo de Marketing e Identidade Visual",
    description:
      "Posicionamento, identidade, oferta e plano de lançamento da Ormora.",
    url: "https://ormora.com.br",
    siteName: "Ormora",
    type: "website",
  },
  other: {
    "codex-preview": "development",
    "brand-domain": "ormora.com.br",
  },
  icons: {
    icon: "/ormora-mark-approved.png",
    shortcut: "/ormora-mark-approved.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
