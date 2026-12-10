import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { JsonLdScript } from "@/components/seo/JsonLdScript";
import { PageShell } from "@/components/site/PageShell";
import { ServiceView } from "@/components/site/SeoPages";
import { getService, services } from "@/lib/seo-pages";
import { absoluteUrl, breadcrumbList, createMetadata, faqEntities } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

type Params = { slug: string };

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return createMetadata({
    title: service.title,
    description: service.description,
    path: `/servicios/${service.slug}`,
  });
}

export default async function ServiceRoute({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const path = `/servicios/${service.slug}`;
  const crumb = [
    { name: "Inicio", path: "/" },
    { name: "Servicios", path: "/servicios" },
    { name: service.title, path },
  ];

  return (
    <PageShell breadcrumb={crumb}>
      <ServiceView service={service} />
      <JsonLdScript
        data={{
          "@context": "https://schema.org",
          "@graph": [
            breadcrumbList(crumb),
            {
              "@type": "Service",
              "@id": `${absoluteUrl(path)}#service`,
              name: service.h1,
              description: service.description,
              serviceType: service.keyword,
              url: absoluteUrl(path),
              provider: { "@id": `${siteConfig.url}/#organization` },
              areaServed: siteConfig.areaServed.map((name) => ({ "@type": "Place", name })),
            },
            {
              "@type": "FAQPage",
              "@id": `${absoluteUrl(path)}#faq`,
              mainEntity: faqEntities(service.faqs),
            },
          ],
        }}
      />
    </PageShell>
  );
}
