export const siteConfig = {
  name: "WhoAmI",
  url: "https://whoami.business",
  title:
    "WhoAmI | Crear página web, tienda online y software a medida en Perú",
  description:
    "Estudio en Perú para crear páginas web, tiendas online, sistemas empresariales y automatización. Diseñamos y desarrollamos soluciones digitales listas para atraer clientes y operar tu negocio.",
  locale: "es_PE",
  email: undefined as string | undefined,
  whatsapp: "51931005970",
  facebook:
    "https://www.facebook.com/people/whoamiStudio/61595534092283/",
  // Prefer raster for social crawlers; SVG cover kept as brand asset.
  ogImage: "/images/studio/fondo.jpeg",
  gtmIds: ["GTM-TZCXS4V8", "GTM-K4V97M7B"] as const,
  areaServed: "Perú",
  serviceType: [
    "Creación de páginas web",
    "Diseño y desarrollo web",
    "Tiendas online y ecommerce",
    "Sistemas empresariales",
    "Automatización e inteligencia artificial",
  ],
} as const;
