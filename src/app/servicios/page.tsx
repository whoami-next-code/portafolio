import { JsonLdScript } from "@/components/seo/JsonLdScript";
import { PageShell } from "@/components/site/PageShell";
import { ServicesIndex } from "@/components/site/SeoPages";
import { breadcrumbList, createMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

const path = "/servicios";
const title = "Empresa de desarrollo de software";
const description =
  "Servicios de WhoAmI: páginas web, tiendas online, sistemas a medida y automatización para empresas en Perú, con atención en Huancayo.";

export const metadata = createMetadata({ title, description, path });

const crumb = [
  { name: "Inicio", path: "/" },
  { name: "Servicios", path },
];

export default function ServiciosPage() {
  return (
    <PageShell breadcrumb={crumb}>
      <ServicesIndex />
      <JsonLdScript
        data={{
          "@context": "https://schema.org",
          "@graph": [
            breadcrumbList(crumb),
            {
              "@type": "CollectionPage",
              "@id": `${siteConfig.url}${path}#webpage`,
              url: `${siteConfig.url}${path}`,
              name: title,
              description,
              isPartOf: { "@id": `${siteConfig.url}/#website` },
              about: { "@id": `${siteConfig.url}/#business` },
              inLanguage: "es-PE",
            },
          ],
        }}
      />
    </PageShell>
  );
}
