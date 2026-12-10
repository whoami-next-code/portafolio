export type Faq = { question: string; answer: string };
export type Section = { heading: string; paragraphs: string[] };
export type RelatedLink = { href: string; label: string };

export type ServicePage = {
  slug: string;
  keyword: string;
  title: string;
  description: string;
  h1: string;
  lead: string;
  problem: string;
  benefits: string[];
  faqs: Faq[];
  related: RelatedLink[];
  cta: string;
};

export type ArticlePage = {
  slug: string;
  keyword: string;
  title: string;
  description: string;
  h1: string;
  published: string;
  sections: Section[];
  related: RelatedLink[];
};

export const services: ServicePage[] = [
  {
    slug: "diseno-web",
    keyword: "diseño de páginas web en Huancayo",
    title: "Diseño de páginas web en Huancayo",
    description:
      "Diseño y desarrollo de páginas web profesionales para empresas en Huancayo y Perú. Sitios claros, rápidos y listos para recibir consultas.",
    h1: "Diseño de páginas web en Huancayo y Perú",
    lead: "Una página web profesional explica qué haces, a quién ayudas y cómo contactarte. La construimos para que una empresa de Huancayo, Junín o cualquier parte del Perú pueda mostrar su servicio sin depender de una plantilla genérica.",
    problem:
      "Muchos negocios compiten solo con una red social. Quien busca un servicio en Google llega a un sitio lento, desactualizado o que no deja claro el siguiente paso. El resultado es una visita que no se convierte en consulta.",
    benefits: [
      "Estructura pensada para que te escriban o pidan una cotización.",
      "Diseño adaptable al celular, donde llega la mayor parte del tráfico.",
      "Contenido y metadatos listos para que los buscadores puedan indexar la página.",
      "Identidad visual alineada a tu marca, no un tema reutilizado.",
    ],
    faqs: [
      {
        question: "¿Una página web reemplaza a una tienda online?",
        answer:
          "No. Una página web presenta tu empresa y canaliza consultas. Si necesitas catálogo, carrito y pedidos, el servicio adecuado es una tienda online.",
      },
      {
        question: "¿Atienden empresas de Huancayo que aún no tienen sitio?",
        answer:
          "Sí. Partimos de tu oferta actual, definimos las secciones necesarias y publicamos un sitio que ya puede recibir mensajes por WhatsApp.",
      },
      {
        question: "¿El sitio queda en mi dominio?",
        answer:
          "Sí. El proyecto se publica en el dominio de tu negocio. WhoAmI te acompaña en el lanzamiento y te explica cómo pedir cambios después.",
      },
    ],
    related: [
      { href: "/servicios/tiendas-online", label: "Crear tienda online" },
      { href: "/proyectos", label: "Ver proyectos reales" },
      { href: "/blog/cuanto-cuesta-una-pagina-web-en-peru", label: "Qué define el alcance de una web" },
    ],
    cta: "diseño de una página web",
  },
  {
    slug: "tiendas-online",
    keyword: "crear tienda online",
    title: "Crear tienda online",
    description:
      "Desarrollo de ecommerce y tiendas online en Perú: catálogo, carrito, pedidos y panel para administrar productos y ventas.",
    h1: "Crear una tienda online para vender con orden",
    lead: "Desarrollamos tiendas y catálogos para negocios que ya venden, o que quieren empezar a tomar pedidos por internet, con un panel para productos, stock y ventas.",
    problem:
      "Vender por mensajes sueltos se rompe cuando crecen los productos, las promociones y los pedidos. El cliente no encuentra el catálogo y el equipo no tiene un lugar único para ver qué se vendió.",
    benefits: [
      "Catálogo navegable en celular y escritorio.",
      "Carrito y flujo de pedido visibles para el cliente.",
      "Panel para productos, stock, pedidos o caja, según el alcance acordado.",
      "Base para conectar pagos e inventario cuando la operación lo necesita.",
    ],
    faqs: [
      {
        question: "¿Toda empresa debería abrir una tienda online?",
        answer:
          "No. Si tu venta depende de una conversación o de una cotización, a veces conviene primero una página web con contacto directo. La tienda tiene sentido cuando hay catálogo y pedidos repetibles.",
      },
      {
        question: "¿Pueden administrar productos y pedidos?",
        answer:
          "Sí. El alcance se define contigo: catálogo público, promociones, pedidos y las pantallas de administración que tu operación usa de verdad.",
      },
      {
        question: "¿Trabajan ecommerce a medida o solo plantillas?",
        answer:
          "Construimos la tienda según el flujo de tu negocio. No entregamos un tema genérico con tu logo encima.",
      },
    ],
    related: [
      { href: "/servicios/diseno-web", label: "Diseño de páginas web" },
      { href: "/servicios/sistemas-empresariales", label: "Sistemas de inventario y ventas" },
      { href: "/blog/ventajas-de-una-tienda-online", label: "Ventajas de una tienda online" },
    ],
    cta: "una tienda online",
  },
  {
    slug: "sistemas-empresariales",
    keyword: "sistemas empresariales a medida",
    title: "Sistemas empresariales a medida",
    description:
      "Sistemas de inventario, ventas, cotizaciones y logística a medida. Desarrollo de sistemas para empresas en Junín y Perú.",
    h1: "Sistemas de inventario, ventas y operación a medida",
    lead: "Cuando hojas de cálculo y chats ya no alcanzan, construimos el sistema que usa tu equipo: cotizaciones, inventario, pedidos, visitas de campo o el flujo que realmente opera el negocio.",
    problem:
      "Cada área guarda la información en un archivo distinto. Se duplican precios, se pierde el estado de un pedido y nadie ve la operación completa. Un sistema genérico sobra en módulos que no usas y falta en el paso que sí importa.",
    benefits: [
      "Pantallas hechas para los roles de tu equipo, no para un ERP estándar.",
      "Inventario, ventas y cotizaciones en el mismo flujo cuando así trabaja la empresa.",
      "Información de campo, como mapas o visitas, si la operación lo requiere.",
      "Una base que se puede integrar con la web o la tienda más adelante.",
    ],
    faqs: [
      {
        question: "¿Esto es un ERP completo?",
        answer:
          "Puede cubrir parte de lo que un ERP promete, limitado a los procesos que hoy te hacen perder tiempo. No instalamos un paquete con decenas de módulos sin uso.",
      },
      {
        question: "¿Sirve para una empresa en Junín?",
        answer:
          "Sí. El desarrollo de sistemas no depende de estar en la misma oficina: definimos el flujo, probamos con tu equipo y publicamos el sistema para que lo usen desde donde operan.",
      },
      {
        question: "¿Se puede empezar por un solo módulo?",
        answer:
          "Sí. Un primer módulo útil, como inventario o cotizaciones, suele ser mejor que prometer un sistema total que no llega a usarse.",
      },
    ],
    related: [
      { href: "/servicios/automatizacion-ia", label: "Automatización empresarial" },
      { href: "/servicios/tiendas-online", label: "Tiendas online" },
      { href: "/proyectos", label: "Ver el centro logístico" },
    ],
    cta: "un sistema empresarial a medida",
  },
  {
    slug: "automatizacion-ia",
    keyword: "automatización empresarial",
    title: "Automatización empresarial",
    description:
      "Automatización de procesos e integraciones para empresas en Perú. Menos tareas repetidas entre WhatsApp, hojas de cálculo y sistemas.",
    h1: "Automatización empresarial para tareas que se repiten",
    lead: "Conectamos las herramientas que ya usas y automatizamos los pasos repetitivos: avisos, registros, sincronización de datos y asistentes cuando aportan al trabajo real.",
    problem:
      "El equipo copia el mismo dato de un chat a una hoja, de la hoja a otro sistema y otra vez al cliente. Ese retrabajo genera errores y ocupa tiempo que debería usarse en vender o atender.",
    benefits: [
      "Flujos claros entre las herramientas que ya existen.",
      "Menos copia manual de pedidos, estados o contactos.",
      "Integraciones por API cuando el sistema de origen lo permite.",
      "Inteligencia artificial solo donde hay una tarea concreta que resolver, no como adorno.",
    ],
    faqs: [
      {
        question: "¿Automatizar significa reemplazar al equipo?",
        answer:
          "No. La automatización quita pasos repetitivos para que las personas atiendan excepciones, clientes y decisiones.",
      },
      {
        question: "¿Siempre hace falta inteligencia artificial?",
        answer:
          "No. Muchas mejoras son una integración o un aviso automático. Proponemos IA cuando la tarea lo justifica, por ejemplo clasificar consultas o responder con el contexto del negocio.",
      },
      {
        question: "¿Pueden conectar un sistema que ya tenemos?",
        answer:
          "Si esa herramienta expone una API, un archivo o un acceso acordado, se puede evaluar la integración. Lo confirmamos en el alcance, antes de prometerlo.",
      },
    ],
    related: [
      { href: "/servicios/sistemas-empresariales", label: "Sistemas empresariales" },
      { href: "/servicios", label: "Todos los servicios" },
      { href: "/blog/como-elegir-una-empresa-de-desarrollo-web", label: "Cómo elegir un equipo de desarrollo" },
    ],
    cta: "automatización para mi negocio",
  },
];

export const articles: ArticlePage[] = [
  {
    slug: "cuanto-cuesta-una-pagina-web-en-peru",
    keyword: "cuánto cuesta crear una página web en Perú",
    title: "Cuánto cuesta una página web en Perú",
    description:
      "Qué cambia el costo de crear una página web en Perú: alcance, páginas, contenidos y funciones. Sin precios inventados: cómo pedir una cotización clara.",
    h1: "Qué define el costo de una página web en Perú",
    published: "2026-12-10",
    sections: [
      {
        heading: "No existe un precio único serio",
        paragraphs: [
          "Una landing de un servicio, un sitio de varias secciones y una tienda con pedidos no cuestan lo mismo porque no resuelven el mismo trabajo. Quien publica un precio cerrado sin preguntar qué vendes, cuántas páginas necesitas y cómo te van a contactar está adivinando.",
          "En WhoAmI la cotización sale después de entender el alcance. Este artículo explica qué mirar para comparar propuestas, no una tarifa de catálogo.",
        ],
      },
      {
        heading: "Lo que suele cambiar el alcance",
        paragraphs: [
          "Cambia si solo necesitas presentar el negocio y recibir consultas, o si también hay catálogo, usuarios, inventario o un panel interno. También cambia si los textos y fotos ya existen o hay que ordenarlos contigo.",
          "Un sitio con pocas páginas bien escritas suele rendir más que uno largo y vacío. El costo sigue al trabajo real: diseño, desarrollo, carga de contenido, publicación y los ajustes posteriores al lanzamiento.",
        ],
      },
      {
        heading: "Qué debería traer una propuesta",
        paragraphs: [
          "Pide por escrito qué páginas o módulos incluye, qué queda fuera, en qué dominio se publica y cómo vas a pedir cambios. Si la propuesta mezcla una página informativa con una tienda y un sistema, separa esas piezas: cada una tiene un objetivo distinto.",
          "Desconfía de los plazos o resultados de Google garantizados. Se puede dejar la web técnicamente lista para indexarse. Nadie puede prometer el primer lugar.",
        ],
      },
      {
        heading: "Cómo cotizar con WhoAmI",
        paragraphs: [
          "Escríbenos por WhatsApp qué ofreces y si buscas una página, una tienda o un sistema. Con eso te decimos el alcance que sí corresponde y qué no hace falta construir todavía.",
        ],
      },
    ],
    related: [
      { href: "/servicios/diseno-web", label: "Diseño de páginas web" },
      { href: "/servicios/tiendas-online", label: "Tiendas online" },
      { href: "/proyectos", label: "Proyectos en producción" },
    ],
  },
  {
    slug: "como-elegir-una-empresa-de-desarrollo-web",
    keyword: "cómo elegir una empresa de desarrollo web",
    title: "Cómo elegir una empresa de desarrollo web",
    description:
      "Criterios prácticos para elegir una empresa de desarrollo web en Perú: trabajo real en producción, alcance escrito y contacto directo.",
    h1: "Cómo elegir una empresa de desarrollo web",
    published: "2026-12-10",
    sections: [
      {
        heading: "Pide trabajo que ya esté en línea",
        paragraphs: [
          "Un render o una maqueta no demuestran que el equipo publica y mantiene software. Revisa sitios o sistemas que puedas abrir, y pregunta qué parte hicieron: la web pública, el panel, la tienda o todo junto.",
          "En WhoAmI los proyectos que mostramos están en producción. Úsalos como referencia de tipo de trabajo, no como promesa de que el tuyo será idéntico.",
        ],
      },
      {
        heading: "El alcance vale más que el adjetivo",
        paragraphs: [
          "“Página premium” o “sistema integral” no dice qué vas a recibir. Pide la lista de pantallas, el responsable de los textos y qué pasa después de publicar. Una empresa ordenada puede explicar qué no va a hacer en esa etapa.",
          "Si necesitas diseño web, tienda y sistema interno, confirma que no estén mezclados en una sola frase. Son tres encargos distintos y se pueden hacer por fases.",
        ],
      },
      {
        heading: "Mira con quién vas a hablar",
        paragraphs: [
          "Conviene hablar con quien entiende el proyecto, no solo con un formulario que nadie responde. Pregunta cómo se aprueban los cambios y quién te avisa cuando algo ya se puede probar.",
          "También mira si el sitio de esa empresa se entiende: si su propia página no dice qué servicio vende, es una señal del criterio que van a aplicar al tuyo.",
        ],
      },
    ],
    related: [
      { href: "/proyectos", label: "Ver proyectos" },
      { href: "/nosotros", label: "Sobre WhoAmI" },
      { href: "/servicios", label: "Servicios" },
    ],
  },
  {
    slug: "ventajas-de-una-tienda-online",
    keyword: "ventajas de tener una tienda online",
    title: "Ventajas de tener una tienda online",
    description:
      "Para qué sirve una tienda online y cuándo un catálogo con pedidos ayuda más que seguir vendiendo solo por mensajes.",
    h1: "Ventajas reales de tener una tienda online",
    published: "2026-12-10",
    sections: [
      {
        heading: "El catálogo no depende del horario",
        paragraphs: [
          "Una tienda muestra productos, precios y condiciones aunque el equipo no esté respondiendo en ese momento. El cliente compara y arma su pedido sin esperar una foto suelta en el chat.",
          "Eso no elimina la conversación. Muchos negocios siguen cerrando detalles por WhatsApp. La tienda ordena lo que antes se repetía en cada mensaje.",
        ],
      },
      {
        heading: "Pedidos e inventario se pueden ver en un solo lugar",
        paragraphs: [
          "Cuando la tienda tiene panel, el equipo revisa productos, pedidos y stock sin reconstruir la venta desde el historial del chat. La Merced PyK es un caso de WhoAmI con catálogo, carrito y administración de ventas: sirve como ejemplo de piezas, no como plantilla para copiar.",
          "Si todavía no tienes catálogo estable, una página web con contacto puede ser el primer paso. La tienda rinde cuando ya hay productos y pedidos que se repiten.",
        ],
      },
      {
        heading: "No reemplaza el trabajo comercial",
        paragraphs: [
          "Publicar una tienda no trae clientes por sí sola. Hace falta decir qué vendes, cómo te encuentran y quién atiende el pedido. El desarrollo deja esa operación lista; la promoción del negocio sigue siendo parte del trabajo de la empresa.",
        ],
      },
    ],
    related: [
      { href: "/servicios/tiendas-online", label: "Desarrollo de tiendas online" },
      { href: "/proyectos", label: "Ver La Merced PyK y otros casos" },
      { href: "/servicios/diseno-web", label: "Si aún no necesitas tienda" },
    ],
  },
];

export function getService(slug: string) {
  return services.find((item) => item.slug === slug);
}

export function getArticle(slug: string) {
  return articles.find((item) => item.slug === slug);
}

export const sitemapEntries = [
  { path: "/", changeFrequency: "weekly" as const, priority: 1, lastModified: "2026-12-10" },
  { path: "/servicios", changeFrequency: "monthly" as const, priority: 0.9, lastModified: "2026-12-10" },
  ...services.map((item) => ({
    path: `/servicios/${item.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.8,
    lastModified: "2026-12-10",
  })),
  { path: "/proyectos", changeFrequency: "monthly" as const, priority: 0.8, lastModified: "2026-12-10" },
  { path: "/nosotros", changeFrequency: "monthly" as const, priority: 0.7, lastModified: "2026-12-10" },
  { path: "/blog", changeFrequency: "weekly" as const, priority: 0.7, lastModified: "2026-12-10" },
  ...articles.map((item) => ({
    path: `/blog/${item.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
    lastModified: item.published,
  })),
];
