import { JsonLdScript } from "@/components/seo/JsonLdScript";
import { PageShell } from "@/components/site/PageShell";
import { AboutPage } from "@/components/site/SeoPages";
import { breadcrumbList, createMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

const path = "/nosotros";
const title = "Empresa de software en Huancayo";
const description =
  "WhoAmI desarrolla software para empresas en Huancayo, Junín y Perú. Atención comercial por WhatsApp, sin oficina física publicada.";

export const metadata = createMetadata({ title, description, path });

const crumb = [
  { name: "Inicio", path: "/" },
  { name: "Nosotros", path },
];

export default function NosotrosPage() {
  return (
    <PageShell breadcrumb={crumb}>
      <AboutPage />
      <JsonLdScript
        data={{
          "@context": "https://schema.org",
          "@graph": [
            breadcrumbList(crumb),
            {
              "@type": "AboutPage",
              url: `${siteConfig.url}${path}`,
              name: title,
              description,
              isPartOf: { "@id": `${siteConfig.url}/#website` },
              about: { "@id": `${siteConfig.url}/#organization` },
              inLanguage: "es-PE",
            },
          ],
        }}
      />
    </PageShell>
  );
}
