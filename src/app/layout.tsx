import type { Metadata } from "next";
import { Gelasio, Lato, Source_Code_Pro } from "next/font/google";
import "./globals.css";

const gelasio = Gelasio({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-gelasio",
  display: "swap",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-lato",
  display: "swap",
});

const sourceCode = Source_Code_Pro({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-source-code",
  display: "swap",
});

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
    <html
      lang="es"
      className={`${gelasio.variable} ${lato.variable} ${sourceCode.variable} scroll-smooth`}
    >
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0&display=block"
        />
      </head>
      <body className="bg-warm-sand font-body text-light-on-surface antialiased selection:bg-light-secondary-container selection:text-light-on-secondary-container">
        {children}
      </body>
    </html>
  );
}
