export const whatsappHref =
  "https://wa.me/51931005970?text=" +
  encodeURIComponent(
    "Hola WhoAmI, quiero conversar sobre un proyecto tecnológico.",
  );

export const facebookHref =
  "https://www.facebook.com/people/whoamiStudio/61595534092283/";

export const navLinks = [
  { href: "#inicio", label: "Inicio" },
  { href: "#servicios", label: "Servicios" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#contacto", label: "Contacto" },
] as const;

export const about = {
  eyebrow: "Sobre WhoAmI",
  title: "Ingeniería de software con criterio editorial.",
  lead: "WhoAmI es una compañía de tecnología enfocada en convertir visiones estratégicas en productos digitales, plataformas empresariales y experiencias web de alto calibre.",
  body: "Operamos en la intersección entre la arquitectura de software, el diseño de interfaces y la estrategia de negocio, construyendo sistemas sólidos que perduran y escalan.",
  chips: [
    { icon: "precision_manufacturing", label: "Tecnología", tone: "violet" },
    { icon: "auto_awesome", label: "Creatividad", tone: "blue" },
    { icon: "apartment", label: "Corporativo", tone: "ink" },
  ],
} as const;

export const serviceColumns = [
  {
    index: "03 / COMERCIO",
    icon: "shopping_bag",
    tone: "violet",
    title: "Ecommerce",
    body: "Tiendas online, catálogos B2B/B2C, pasarelas de pago y sincronización directa con inventario y facturación.",
    meta: "Catálogos · Pagos · Paneles",
  },
  {
    index: "04 / IDENTIDAD",
    icon: "palette",
    tone: "violet",
    title: "Branding Digital",
    body: "Identidad visual, sistemas de logotipo, tipografía, paletas cromáticas y aplicaciones digitales consistentes.",
    meta: "Identidad · Sistemas Visuales",
  },
  {
    index: "05 / INTELIGENCIA",
    icon: "smart_toy",
    tone: "blue",
    title: "Automatización e IA",
    body: "Integraciones entre APIs, orquestación de flujos y soluciones de inteligencia artificial aplicadas al negocio.",
    meta: "APIs · Flujos · Agentes IA",
  },
] as const;

export const projects = [
  {
    id: "logistica",
    variant: "lead",
    eyebrow: "CASO DESTACADO · SISTEMA OPERATIVO",
    title: "Centro logístico",
    body: "Sistema en producción para operación de campo: mapa en vivo con GPS real, cobertura de establecimientos, inventario, cotizaciones y panel administrativo unificado.",
    cta: "Ver sitio",
    href: "https://overflowing-analysis-production-0c04.up.railway.app/dashboard",
    image: "/images/projects/apolo-mapa.jpg",
    alt: "Mapa en vivo con GPS y cobertura de establecimientos",
    gallery: [
      {
        src: "/images/projects/apolo-mapa.jpg",
        alt: "Mapa en vivo con locales, cobertura y traza GPS",
      },
      {
        src: "/images/projects/apolo-admin.jpg",
        alt: "Dashboard de operaciones con inventario y cotizaciones",
      },
      {
        src: "/images/projects/apolo-logistica.jpg",
        alt: "Centro de control logístico con pedidos y visitas de campo",
      },
    ],
    tone: "violet",
    scope: [
      "Mapa en vivo OpenStreetMap",
      "GPS, cobertura y check-ins",
      "Dashboard, inventario y cotizaciones",
    ],
  },
  {
    id: "la-merced",
    variant: "wide",
    eyebrow: "ECOMMERCE EN PRODUCCIÓN",
    title: "La Merced PyK",
    body: "Tienda online con catálogo, carrito, promociones, chat y panel de administración para stock, ventas, pedidos y caja.",
    cta: "Ver tienda",
    href: "https://rare-growth-production.up.railway.app/",
    image: "/images/projects/la-merced-tienda.png",
    alt: "Tienda online de La Merced PyK",
    tone: "blue",
    scope: [
      "Catálogo y checkout",
      "Panel de ventas e inventario",
      "Chat y promociones",
    ],
  },
  {
    id: "lca",
    variant: "compact",
    eyebrow: "CATÁLOGO INTERACTIVO",
    title: "LCA Accesorios",
    body: "Catálogo comercial con exploración de productos y experiencia pensada para conversión B2C.",
    cta: "Ver catálogo",
    href: "https://lca.whoami.business/",
    image: "/images/projects/lca-accesorios.png",
    alt: "Catálogo interactivo de LCA Accesorios",
    tone: "violet",
    scope: [
      "Catálogo navegable",
      "Presentación de producto",
      "Despliegue en producción",
    ],
  },
  {
    id: "crr",
    variant: "system",
    eyebrow: "SITIO CORPORATIVO",
    title: "CRR Seguros",
    body: "Presencia digital corporativa para comunicación de servicios, confianza de marca y contacto comercial.",
    cta: "Ver sitio",
    href: "https://crr-blue.vercel.app/",
    image: "/images/projects/crr-seguros.png",
    alt: "Sitio corporativo de CRR Seguros",
    tone: "blue",
    scope: [
      "Sitio corporativo responsive",
      "Narrativa de servicios",
      "CTA de contacto",
    ],
  },
  {
    id: "blog-whoami",
    variant: "feature",
    eyebrow: "PUBLICACIÓN EDITORIAL",
    title: "Blog WhoAmI",
    body: "Plataforma de artículos técnicos con categorías, tema claro/oscuro y foco en guías prácticas de tecnología.",
    cta: "Leer blog",
    href: "https://blog-whoami.vercel.app/",
    image: "/images/projects/blog-whoami.png",
    alt: "Blog técnico de WhoAmI",
    tone: "violet",
    scope: [
      "Blog con categorías",
      "Tema claro / oscuro",
      "Contenido técnico aplicado",
    ],
  },
] as const;

export const capabilities = [
  {
    id: "web",
    index: "01",
    icon: "language",
    tone: "violet",
    title: "Desarrollo web",
    body: "Sitios corporativos, plataformas y aplicaciones web en Next.js, React y TypeScript con arquitectura SEO técnica y rendimiento optimizado.",
    tags: ["Next.js & React", "TypeScript", "SEO Técnico"],
  },
  {
    id: "systems",
    index: "02",
    icon: "space_dashboard",
    tone: "blue",
    title: "Sistemas empresariales",
    body: "Dashboards administrativos, control de inventarios, ventas, cotizaciones, CRM y logística hechos exactamente para la operación de cada negocio.",
    tags: ["ERP & CRM", "Inventarios", "Logística"],
  },
  {
    id: "ecommerce",
    index: "03",
    icon: "shopping_bag",
    tone: "violet",
    title: "E-commerce",
    body: "Tiendas online y catálogos B2B/B2C multidispositivo con pasarelas de pago y sincronización directa con inventario y facturación.",
    tags: ["Catálogos B2B/B2C", "Pagos", "Facturación"],
  },
  {
    id: "automation",
    index: "04",
    icon: "account_tree",
    tone: "blue",
    title: "Automatización",
    body: "Orquestación de procesos repetitivos, webhooks empresariales y flujos operativos automatizados entre distintas áreas del negocio.",
    tags: ["Orquestación", "Webhooks", "Flujos Operativos"],
  },
  {
    id: "ai",
    index: "05",
    icon: "smart_toy",
    tone: "violet",
    title: "Inteligencia artificial",
    body: "Agentes conversacionales con contexto real y soluciones de inteligencia artificial aplicadas a la operación y atención comercial.",
    tags: ["Agentes IA", "Asistentes", "Contexto Real"],
  },
  {
    id: "integrations",
    index: "06",
    icon: "database",
    tone: "blue",
    title: "Integraciones tecnológicas",
    body: "Modelado relacional, integraciones entre APIs REST/GraphQL, autenticación segura y sincronización de datos en tiempo real.",
    tags: ["APIs REST/GraphQL", "Autenticación", "Tiempo Real"],
  },
] as const;

export const phases = [
  {
    index: "Fase I",
    tone: "violet",
    title: "Descubrimiento y Estrategia",
    body: "Mapeo de objetivos de negocio, usuarios, flujos críticos y alcance técnico real.",
  },
  {
    index: "Fase II",
    tone: "violet",
    title: "Arquitectura y UX/UI",
    body: "Prototipos navegables, sistema de diseño y validación visual antes de escribir código.",
  },
  {
    index: "Fase III",
    tone: "blue",
    title: "Ingeniería y Desarrollo",
    body: "Construcción iterativa con entregas verificables, código limpio y pruebas de rendimiento.",
  },
  {
    index: "Fase IV",
    tone: "blue",
    title: "Lanzamiento y Evolución",
    body: "Despliegue controlado, capacitación del equipo y soporte evolutivo continuo.",
  },
] as const;

export const reasons = [
  {
    iconTone: "violet",
    title: "Cero plantillas genéricas",
    body: "Cada interfaz responde a la identidad y operación específica de tu empresa.",
  },
  {
    iconTone: "blue",
    title: "Visión de producto completa",
    body: "Unimos marca, experiencia de usuario e ingeniería de sistemas sin fricciones.",
  },
  {
    iconTone: "violet",
    title: "Comunicación directa",
    body: "Trato transparente con especialistas involucrados en cada etapa del proyecto.",
  },
] as const;

export const footerColumns = {
  studio: [
    { href: "#inicio", label: "Inicio" },
    { href: "#servicios", label: "Servicios" },
    { href: "#proyectos", label: "Proyectos" },
    { href: "#nosotros", label: "Nosotros" },
  ],
  solutions: [
    { href: "#servicios", label: "Diseño y Desarrollo Web" },
    { href: "#servicios", label: "Sistemas Empresariales" },
    { href: "#servicios", label: "Ecommerce & Catálogos" },
    { href: "#servicios", label: "Branding Digital" },
  ],
} as const;
