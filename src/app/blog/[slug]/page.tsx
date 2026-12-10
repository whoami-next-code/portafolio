import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { JsonLdScript } from "@/components/seo/JsonLdScript";
import { PageShell } from "@/components/site/PageShell";
import { ArticleView } from "@/components/site/SeoPages";
import { articles, getArticle } from "@/lib/seo-pages";
import { absoluteUrl, breadcrumbList, createMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

type Params = { slug: string };

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return createMetadata({
    title: article.title,
    description: article.description,
    path: `/blog/${article.slug}`,
    ogType: "article",
  });
}

export default async function ArticleRoute({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const path = `/blog/${article.slug}`;
  const crumb = [
    { name: "Inicio", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: article.title, path },
  ];
  const url = absoluteUrl(path);

  return (
    <PageShell breadcrumb={crumb}>
      <ArticleView article={article} />
      <JsonLdScript
        data={{
          "@context": "https://schema.org",
          "@graph": [
            breadcrumbList(crumb),
            {
              "@type": "Article",
              "@id": `${url}#article`,
              headline: article.h1,
              description: article.description,
              datePublished: article.published,
              dateModified: article.published,
              inLanguage: "es-PE",
              mainEntityOfPage: url,
              author: {
                "@type": "Organization",
                name: siteConfig.name,
                url: siteConfig.url,
              },
              publisher: { "@id": `${siteConfig.url}/#organization` },
              image: `${siteConfig.url}${siteConfig.ogImage}`,
            },
          ],
        }}
      />
    </PageShell>
  );
}
