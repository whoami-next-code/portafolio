export const whatsappHref =
  "https://wa.me/51905458243?text=" +
  encodeURIComponent(
    "Hola WhoAmI, quiero cotizar una página web / sistema digital para mi negocio.",
  );

export function whatsappForService(service: string) {
  return (
    "https://wa.me/51905458243?text=" +
    encodeURIComponent(
      `Hola WhoAmI, me interesa ${service}. Quiero una propuesta para mi negocio.`,
    )
  );
}

export const facebookHref =
  "https://www.facebook.com/people/whoamiStudio/61595534092283/";

export const navLinks = [
  { href: "/", label: "Inicio" },
  { href: "/servicios", label: "Servicios" },
  { href: "/proyectos", label: "Proyectos" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/blog", label: "Blog" },
  { href: "#contacto", label: "Contacto" },
] as const;

export const about = {
  eyebrow: "Sobre WhoAmI",
  title: "Tu socio digital para atraer clientes y operar mejor.",
  lead: "WhoAmI crea páginas web, tiendas online y sistemas a medida para empresas en Perú que necesitan verse profesionales y vender o atender con más orden.",
  body: "No entregamos plantillas genéricas: diseñamos, desarrollamos y lanzamos soluciones pensadas para que el visitante confíe, consulte y se convierta en cliente. Atendemos empresas en Huancayo, Junín y el resto del Perú.",
  chips: [
    { icon: "language", label: "Páginas web", tone: "violet" },
    { icon: "storefront", label: "Ecommerce", tone: "blue" },
    { icon: "apartment", label: "Sistemas", tone: "ink" },
  ],
} as const;

export const heroCopy = {
  eyebrow: "Creación de páginas web · Tiendas · Sistemas",
  titleLead: "Creamos páginas web",
  titleAccent: "que traen clientes.",
  body: "Si buscas crear una página web, una tienda online o un sistema para tu empresa en Perú, te acompañamos desde la idea hasta el lanzamiento — con diseño claro, SEO técnico y contacto directo por WhatsApp.",
  primaryCta: "Cotizar por WhatsApp",
  secondaryCta: "Ver casos reales",
} as const;

export const faqs = [
  {
    question: "¿Qué servicios ofrece WhoAmI?",
    answer:
      "Creamos páginas web corporativas, landing pages, tiendas online, catálogos digitales, sistemas empresariales (ventas, inventario, logística, CRM) y automatizaciones con IA. Todo a medida para tu negocio.",
  },
  {
    question: "¿Pueden crear una página web para mi empresa en Perú?",
    answer:
      "Sí. Diseñamos y desarrollamos sitios web profesionales listos para publicar, optimizados para verse bien en celular y para que Google pueda indexarlos. Incluyen formularios o WhatsApp para que te contacten.",
  },
  {
    question: "¿Cuánto demora un proyecto?",
    answer:
      "Una landing o sitio corporativo suele tomar de 1 a 3 semanas según alcance. Un ecommerce o sistema a medida se define en una propuesta clara después de entender tu operación.",
  },
  {
    question: "¿Cómo empiezo y cómo cotizo?",
    answer:
      "Escríbenos por WhatsApp con qué necesitas (página web, tienda, sistema u otro). Te pedimos contexto del negocio, te proponemos alcance y te damos una cotización sin rodeos.",
  },
  {
    question: "¿Trabajan con negocios que recién empiezan?",
    answer:
      "Sí. Atendemos emprendedores y empresas que necesitan presencia digital seria: desde la primera página web hasta plataformas que ya operan ventas, stock o logística.",
  },
] as const;

export const serviceColumns = [
  {
    index: "03 / COMERCIO",
    icon: "shopping_bag",
    tone: "violet",
    title: "Ecommerce",
    body: "Tiendas online, catálogos B2B/B2C, pasarelas de pago y sincronización directa con inventario y facturación.",
    meta: "Catálogos · Pagos · Paneles",
    href: "/servicios/tiendas-online",
  },
  {
    index: "04 / IDENTIDAD",
    icon: "palette",
    tone: "violet",
    title: "Branding Digital",
    body: "Identidad visual, sistemas de logotipo, tipografía, paletas cromáticas y aplicaciones digitales consistentes.",
    meta: "Identidad · Sistemas Visuales",
    href: "/servicios",
  },
  {
    index: "05 / INTELIGENCIA",
    icon: "smart_toy",
    tone: "blue",
    title: "Automatización e IA",
    body: "Integraciones entre APIs, orquestación de flujos y soluciones de inteligencia artificial aplicadas al negocio.",
    meta: "APIs · Flujos · Agentes IA",
    href: "/servicios/automatizacion-ia",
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
  {
    id: "constructer",
    variant: "showcase",
    eyebrow: "SITIO DE ARQUITECTURA E INTERIORES",
    title: "Constructer",
    body: "Sitio editorial para un estudio de arquitectura e interiores: hero visual, servicios, portafolio, proyecto destacado, proceso, testimonios y solicitud de consulta.",
    cta: "Ver sitio",
    href: "https://construrtor.amplify.app/",
    image: "/images/projects/constructer.png",
    alt: "Portada de Constructer con arquitectura contemporánea y diseño de interiores",
    tone: "blue",
    scope: [
      "Landing editorial responsive",
      "Portafolio y proyecto destacado",
      "Formulario de consulta",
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
    body: "Creamos páginas web corporativas y landing pages en Next.js y React, con SEO técnico, velocidad y diseño listo para que te encuentren y te contacten.",
    tags: ["Crear página web", "Next.js & React", "SEO Técnico"],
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
    title: "Hecho para convertir",
    body: "La página no solo se ve bien: guía al visitante a escribirte, cotizar o comprar.",
  },
  {
    iconTone: "blue",
    title: "Visión de producto completa",
    body: "Unimos marca, experiencia de usuario e ingeniería sin fricciones ni intermediarios.",
  },
  {
    iconTone: "violet",
    title: "Comunicación directa",
    body: "Cotizas y avanzas por WhatsApp con quien construye el proyecto, sin rodeos.",
  },
] as const;

export const footerColumns = {
  studio: [
    { href: "/", label: "Inicio" },
    { href: "/servicios", label: "Servicios" },
    { href: "/proyectos", label: "Proyectos" },
    { href: "/nosotros", label: "Nosotros" },
    { href: "/blog", label: "Blog" },
  ],
  solutions: [
    { href: "/servicios/diseno-web", label: "Diseño y Desarrollo Web" },
    { href: "/servicios/sistemas-empresariales", label: "Sistemas Empresariales" },
    { href: "/servicios/tiendas-online", label: "Ecommerce y Catálogos" },
    { href: "/servicios/automatizacion-ia", label: "Automatización e IA" },
  ],
} as const;
