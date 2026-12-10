import { JsonLdScript } from "@/components/seo/JsonLdScript";
import { PageShell } from "@/components/site/PageShell";
import { BlogIndex } from "@/components/site/SeoPages";
import { articles } from "@/lib/seo-pages";
import { absoluteUrl, breadcrumbList, createMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

const path = "/blog";
const title = "Guías de presencia digital";
const description =
  "Artículos de WhoAmI sobre el costo de una página web, cómo elegir un equipo de desarrollo y cuándo conviene una tienda online.";

export const metadata = createMetadata({ title, description, path });

const crumb = [
  { name: "Inicio", path: "/" },
  { name: "Blog", path },
];

export default function BlogPage() {
  return (
    <PageShell breadcrumb={crumb}>
      <BlogIndex />
      <JsonLdScript
        data={{
          "@context": "https://schema.org",
          "@graph": [
            breadcrumbList(crumb),
            {
              "@type": "Blog",
              url: `${siteConfig.url}${path}`,
              name: "Guías WhoAmI",
              description,
              publisher: { "@id": `${siteConfig.url}/#organization` },
              blogPost: articles.map((article) => ({
                "@type": "BlogPosting",
                headline: article.h1,
                url: absoluteUrl(`/blog/${article.slug}`),
                datePublished: article.published,
              })),
            },
          ],
        }}
      />
    </PageShell>
  );
}
