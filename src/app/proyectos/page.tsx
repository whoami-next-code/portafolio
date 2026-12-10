import { JsonLdScript } from "@/components/seo/JsonLdScript";
import { PageShell } from "@/components/site/PageShell";
import { ProjectsIndex } from "@/components/site/SeoPages";
import { breadcrumbList, createMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

const path = "/proyectos";
const title = "Proyectos de desarrollo web";
const description =
  "Proyectos reales de WhoAmI: páginas corporativas, tiendas online y sistemas operativos que ya están en producción.";

export const metadata = createMetadata({ title, description, path });

const crumb = [
  { name: "Inicio", path: "/" },
  { name: "Proyectos", path },
];

export default function ProyectosPage() {
  return (
    <PageShell breadcrumb={crumb}>
      <ProjectsIndex />
      <JsonLdScript
        data={{
          "@context": "https://schema.org",
          "@graph": [
            breadcrumbList(crumb),
            {
              "@type": "CollectionPage",
              url: `${siteConfig.url}${path}`,
              name: title,
              description,
              isPartOf: { "@id": `${siteConfig.url}/#website` },
              inLanguage: "es-PE",
            },
          ],
        }}
      />
    </PageShell>
  );
}
