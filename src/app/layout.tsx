import type { Metadata } from "next";
import Script from "next/script";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteConfig } from "@/lib/site";
import "./globals.css";

const googleVerification = process.env.GOOGLE_SITE_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "crear página web",
    "crear pagina web Perú",
    "diseño de páginas web",
    "desarrollo web",
    "tienda online",
    "ecommerce Perú",
    "sistemas empresariales",
    "software a medida",
    "landing page",
    "WhoAmI",
    "estudio de tecnología",
    "Perú",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  category: "business",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} — crear página web y software en Perú`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: googleVerification
    ? { google: googleVerification }
    : undefined,
  icons: {
    icon: [{ url: "/images/brand/whoami-mark.svg", type: "image/svg+xml" }],
    apple: [{ url: "/images/brand/whoami-mark.svg" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth dark" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(() => {try {const k = "whoami-theme"; const s = localStorage.getItem(k); const d = window.matchMedia("(prefers-color-scheme: dark)").matches; const t = s === "light" || s === "dark" ? s : d ? "dark" : "light"; const r = document.documentElement; r.classList.toggle("dark", t === "dark"); r.dataset.theme = t; r.style.colorScheme = t;} catch (e) {}})();`,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Gelasio:wght@500;600&family=Lato:wght@400;700&family=Source+Code+Pro:wght@500&display=swap"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0&display=swap"
        />
        <JsonLd />
      </head>
      <body className="bg-night font-body text-ivory antialiased selection:bg-violet-soft selection:text-paper">
        {siteConfig.gtmIds.map((gtmId) => (
          <noscript key={`gtm-ns-${gtmId}`}>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
              title={`Google Tag Manager ${gtmId}`}
            />
          </noscript>
        ))}
        <Script id="gtm-datalayer" strategy="afterInteractive">{`
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
`}</Script>
        {siteConfig.gtmIds.map((gtmId) => (
          <Script
            key={gtmId}
            id={`gtm-${gtmId}`}
            src={`https://www.googletagmanager.com/gtm.js?id=${gtmId}`}
            strategy="afterInteractive"
          />
        ))}
        {children}
      </body>
    </html>
  );
}
