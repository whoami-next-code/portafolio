import { faqs } from "@/lib/content";
import { faqEntities } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

const areaServed = siteConfig.areaServed.map((name) => ({
  "@type": name === "Perú" ? "Country" : name === "Huancayo" ? "City" : "AdministrativeArea",
  name,
}));

export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteConfig.url}/#organization`,
        name: siteConfig.name,
        url: siteConfig.url,
        logo: `${siteConfig.url}/images/brand/whoami-mark.svg`,
        sameAs: [siteConfig.facebook],
        areaServed,
      },
      {
        "@type": "ProfessionalService",
        "@id": `${siteConfig.url}/#business`,
        name: siteConfig.name,
        url: siteConfig.url,
        image: `${siteConfig.url}${siteConfig.ogImage}`,
        description: siteConfig.description,
        areaServed,
        telephone: `+${siteConfig.whatsapp}`,
        sameAs: [siteConfig.facebook],
        serviceType: [...siteConfig.serviceType],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Servicios WhoAmI",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Diseño y desarrollo web",
                url: `${siteConfig.url}/servicios/diseno-web`,
                description:
                  "Páginas web profesionales para presentar un negocio y recibir consultas.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Tiendas online",
                url: `${siteConfig.url}/servicios/tiendas-online`,
                description:
                  "Tiendas y catálogos con carrito, administración de productos y pedidos.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Sistemas empresariales a medida",
                url: `${siteConfig.url}/servicios/sistemas-empresariales`,
                description:
                  "Sistemas de inventario, ventas, cotizaciones y operación diaria.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Automatización empresarial",
                url: `${siteConfig.url}/servicios/automatizacion-ia`,
                description:
                  "Integración de herramientas y automatización de tareas repetitivas.",
              },
            },
          ],
        },
      },
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        url: siteConfig.url,
        name: siteConfig.name,
        description: siteConfig.description,
        publisher: { "@id": `${siteConfig.url}/#organization` },
        inLanguage: "es-PE",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function HomeJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${siteConfig.url}/#webpage`,
        url: siteConfig.url,
        name: siteConfig.title,
        description: siteConfig.description,
        isPartOf: { "@id": `${siteConfig.url}/#website` },
        about: { "@id": `${siteConfig.url}/#business` },
        inLanguage: "es-PE",
      },
      {
        "@type": "FAQPage",
        "@id": `${siteConfig.url}/#faq`,
        url: `${siteConfig.url}/#preguntas`,
        mainEntity: faqEntities(faqs.map((item) => ({ ...item }))),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
