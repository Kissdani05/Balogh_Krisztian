import type { Metadata } from "next";
import Script from "next/script";
import { Outfit, Inter } from "next/font/google";
import "./globals.css";

const outfit = Outfit({ subsets: ["latin"], variable: "--head" });
const inter = Inter({ subsets: ["latin"], variable: "--body" });

const SITE_URL = "https://bdsystem.hu";
const TITLE = "Balogh Krisztián | Villanyszerelő – egész Magyarország és Európa";
const DESCRIPTION =
  "Megbízható villanyszerelő lakossági és ipari munkákhoz egész Magyarországon és Európában. Gyors kiszállás, precíz kivitelezés, garanciával. Hívható éjjel-nappal.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Balogh Krisztián – Villanyszerelő",
    title: TITLE,
    description: DESCRIPTION,
    locale: "hu_HU",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Balogh Krisztián villanyszerelő – egész Magyarország és Európa"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og-image.jpg"]
  }
};

// Még az első kirajzolás előtt beállítja a mentett nyelvet, hogy ne villanjon fel a magyar szöveg.
const languageBootScript = `
(function () {
  try {
    var lang = localStorage.getItem("bk-language");
    if (lang === "en" || lang === "de") {
      var root = document.documentElement;
      root.lang = lang;
      root.classList.add("lang-pending");
      setTimeout(function () { root.classList.remove("lang-pending"); }, 2500);
    }
  } catch (e) {}
})();
`;

// Botpress v3: a chat megnyitásakor proactive-trigger eseményt küld a botnak.
const botpressEventScript = `
(function () {
  var tries = 0;
  function attach() {
    var bp = window.botpress;
    if (!bp || typeof bp.on !== "function") {
      if (tries++ < 40) setTimeout(attach, 250);
      return;
    }
    var sent = false;
    bp.on("webchat:opened", function () {
      if (sent) return;
      var send = function (retry) {
        Promise.resolve()
          .then(function () { return bp.sendEvent({ type: "proactive-trigger" }); })
          .then(function () { sent = true; })
          .catch(function () { if (retry > 0) setTimeout(function () { send(retry - 1); }, 1000); });
      };
      send(5);
    });
  }
  attach();
})();
`;

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hu" className={`${outfit.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: languageBootScript }} />
        <Script
          src="https://statisztika.bdsystem.hu/script.js"
          data-website-id="8255307d-4a64-4fc7-808a-773a8ceda900"
          strategy="afterInteractive"
        />
      </head>
      <body>
        {children}
        <Script
          src="https://cdn.botpress.cloud/webchat/v3.6/inject.js"
          strategy="afterInteractive"
        />
        <Script
          src="https://files.bpcontent.cloud/2026/06/17/21/20260617211858-MH14LM8J.js"
          strategy="afterInteractive"
        />
        <Script id="botpress-event" strategy="afterInteractive">
          {botpressEventScript}
        </Script>
      </body>
    </html>
  );
}
