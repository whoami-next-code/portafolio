import { faqs } from "@/lib/content";
import { siteConfig } from "@/lib/site";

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
        areaServed: siteConfig.areaServed,
      },
      {
        "@type": "ProfessionalService",
        "@id": `${siteConfig.url}/#business`,
        name: siteConfig.name,
        url: siteConfig.url,
        image: `${siteConfig.url}${siteConfig.ogImage}`,
        description: siteConfig.description,
        areaServed: siteConfig.areaServed,
        priceRange: "$$",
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
                name: "Creación de páginas web",
                description:
                  "Sitios corporativos y landing pages orientadas a conversión, SEO y presencia comercial.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Tiendas online y ecommerce",
                description:
                  "Catálogos B2B/B2C, pasarelas de pago e integración con inventario.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Sistemas empresariales a medida",
                description:
                  "Dashboards, CRM, logística, ventas e inventario para la operación diaria.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Automatización e inteligencia artificial",
                description:
                  "Flujos automatizados, integraciones y agentes IA aplicados al negocio.",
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
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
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
