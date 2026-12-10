export const siteConfig = {
  name: "WhoAmI",
  url: "https://whoami.business",
  title: "WhoAmI | Diseño Web y Desarrollo de Software en Perú",
  description:
    "Creamos páginas web profesionales, tiendas online y sistemas empresariales a medida. Desarrollo web en Perú con atención en Huancayo.",
  locale: "es_PE",
  email: undefined as string | undefined,
  whatsapp: "51931005970",
  facebook:
    "https://www.facebook.com/people/whoamiStudio/61595534092283/",
  // Prefer raster for social crawlers; SVG cover kept as brand asset.
  ogImage: "/images/studio/fondo.jpeg",
  gtmIds: ["GTM-TZCXS4V8", "GTM-K4V97M7B"] as const,
  areaServed: ["Perú", "Junín", "Huancayo"] as const,
  serviceType: [
    "Creación de páginas web",
    "Diseño y desarrollo web",
    "Tiendas online y ecommerce",
    "Sistemas empresariales",
    "Automatización e inteligencia artificial",
  ],
} as const;
