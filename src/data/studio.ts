export const studio = {
  name: "WhoAmI", descriptor: "Soluciones Tecnológicas",
  headline: "Construimos tecnología que impulsa negocios.",
  description: "Diseñamos y desarrollamos soluciones digitales, sistemas empresariales y experiencias tecnológicas que convierten necesidades reales en oportunidades de crecimiento.",
  nav: [{href:"/",label:"Inicio"},{href:"/servicios",label:"Servicios"},{href:"/proyectos",label:"Proyectos"},{href:"/nosotros",label:"Nosotros"},{href:"/contacto",label:"Contacto"}],
} as const;
export const services = [
  {id:"desarrollo-web",title:"Desarrollo web",description:"Sitios corporativos, plataformas digitales y aplicaciones web.",capabilities:["Sitios institucionales","Aplicaciones web","Integraciones API","SEO técnico"]},
  {id:"sistemas-empresariales",title:"Sistemas empresariales",description:"Digitalizamos la operación con herramientas adaptadas a los procesos de cada negocio.",capabilities:["ERP y CRM","Inventarios","Logística y ventas","Administración"]},
  {id:"comercio-electronico",title:"Comercio electrónico",description:"Tiendas digitales y plataformas comerciales que conectan catálogo, atención y operación.",capabilities:["Catálogos","Carritos y pedidos","Paneles comerciales","Integraciones"]},
  {id:"automatizacion-ia",title:"Automatización e inteligencia artificial",description:"Exploramos soluciones que reduzcan tareas repetitivas y faciliten el acceso a la información.",capabilities:["Automatización de procesos","Chatbots","Integraciones","Asistentes inteligentes"]},
  {id:"software-a-medida",title:"Software a medida",description:"Sistemas diseñados para necesidades específicas de cada organización.",capabilities:["Arquitectura de software","APIs y bases de datos","Aplicaciones móviles","Despliegue y evolución"]},
];
export const process = [
  ["Descubrimiento","Entender el negocio, los problemas y los objetivos."],
  ["Estrategia","Definir alcance, arquitectura y solución."],
  ["Diseño","Construir experiencias e interfaces coherentes."],
  ["Desarrollo","Implementar software funcional y escalable."],
  ["Implementación","Desplegar, probar y preparar la solución."],
  ["Evolución","Mantener, optimizar y mejorar el producto."],
] as const;
