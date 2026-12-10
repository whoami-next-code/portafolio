import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WhoAmI — Estudio de Tecnología, Software y Experiencias Digitales",
  description:
    "Diseñamos y desarrollamos soluciones digitales que conectan marcas, personas y tecnología para crear nuevas oportunidades.",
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
      </head>
      <body className="bg-night font-body text-ivory antialiased selection:bg-violet-soft selection:text-paper">
        {children}
      </body>
    </html>
  );
}
