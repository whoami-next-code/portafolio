export const navLinks = [
  { href: "#inicio", label: "Inicio", active: true },
  { href: "#servicios", label: "Servicios", active: false },
  { href: "#proyectos", label: "Proyectos", active: false },
  { href: "#nosotros", label: "Nosotros", active: false },
  { href: "#contacto", label: "Contacto", active: false },
] as const;

export const about = {
  eyebrow: "Sobre WhoAmI",
  title: "Ingeniería de software con criterio editorial.",
  lead: "WhoAmI es una compañía de tecnología enfocada en convertir visiones estratégicas en productos digitales, plataformas empresariales y experiencias web de alto calibre.",
  body: "Operamos en la intersección entre la arquitectura de software, el diseño de interfaces y la estrategia de negocio, construyendo sistemas sólidos que perduran y escalan.",
  chips: [
    { icon: "precision_manufacturing", label: "Tecnología 40%", tone: "violet" },
    { icon: "auto_awesome", label: "Creatividad 35%", tone: "blue" },
    { icon: "apartment", label: "Corporativo 25%", tone: "ink" },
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
    id: "industrias-sp",
    variant: "lead",
    eyebrow: "CASO DESTACADO · B2B",
    title: "Industrias SP",
    body: "Presencia digital industrial con catálogo técnico estructurado, fichas descargables y módulo de solicitud de cotizaciones en tiempo real.",
    cta: "Explorar caso de estudio",
    image: "/images/projects/industrias-sp.svg",
    alt: "Maqueta digital del proyecto Industrias SP",
    tone: "violet",
  },
  {
    id: "la-merced",
    variant: "wide",
    eyebrow: "ECOMMERCE & CATÁLOGO",
    title: "Importaciones La Merced",
    body: "Tienda digital multidispositivo orientada a la exploración rápida de inventario y gestión comercial.",
    image: "/images/projects/la-merced.svg",
    alt: "Maqueta digital del proyecto Importaciones La Merced",
    tone: "blue",
  },
  {
    id: "delicias",
    variant: "compact",
    eyebrow: "EXPERIENCIA DE MARCA & WEB",
    title: "Delicias",
    body: "Identidad digital y plataforma editorial para resaltar productos y pedidos en línea.",
    image: "/images/projects/delicias.svg",
    alt: "Maqueta digital del proyecto Delicias",
    tone: "violet",
  },
  {
    id: "apolo",
    variant: "system",
    eyebrow: "SISTEMA DE GESTIÓN & LOGÍSTICA",
    title: "Apolo Import",
    body: "Entorno administrativo para control de importaciones, seguimiento de clientes, estados de despacho y flujos operativos unificados.",
    cta: "Ver arquitectura del sistema",
    image: "/images/projects/apolo.svg",
    alt: "Maqueta digital del proyecto Apolo Import",
    tone: "blue",
  },
] as const;

export const capabilities = [
  {
    icon: "layers",
    tone: "violet",
    title: "Frontend & Diseño UI",
    body: "Next.js, React, TypeScript y librerías de componentes documentadas con consistencia visual total.",
  },
  {
    icon: "database",
    tone: "blue",
    title: "Backend, APIs & Datos",
    body: "Modelado relacional, integraciones REST/GraphQL, autenticación segura y sincronización en tiempo real.",
  },
  {
    icon: "shopping_bag",
    tone: "violet",
    title: "Comercio & Facturación",
    body: "Pasarelas de pago locales e internacionales, inventarios multisede y flujos de despacho automatizados.",
  },
  {
    icon: "smart_toy",
    tone: "blue",
    title: "Automatización & IA",
    body: "Orquestación de procesos repetitivos, webhooks empresariales y agentes conversacionales con contexto real.",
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
