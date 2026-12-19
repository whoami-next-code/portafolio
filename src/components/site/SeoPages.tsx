import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { phases, projects, whatsappForService, whatsappHref } from "@/lib/content";
import type { ArticlePage, RelatedLink, ServicePage } from "@/lib/seo-pages";
import { articles, services } from "@/lib/seo-pages";
import { focusRing, glassPanel } from "@/lib/styles";
import { cn } from "@/lib/utils";

function Related({ links }: { links: RelatedLink[] }) {
  return (
    <nav aria-label="Relacionado" className="flex flex-col gap-3 border-t border-violet-soft/20 pt-6">
      <h2 className="font-headline text-title-lg font-medium text-ivory">También puede servirte</h2>
      <ul className="flex flex-col gap-2">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="font-body text-body-md text-cream hover:text-violet-soft">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function WhatsAppCta({ topic, label }: { topic?: string; label: string }) {
  const href = topic ? whatsappForService(topic) : whatsappHref;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex w-fit items-center gap-2 rounded-full bg-deep-violet px-5 py-3 text-paper",
        focusRing,
      )}
    >
      <span className="font-label text-label-lg font-bold">{label}</span>
      <Icon name="arrow_forward" className="text-[18px]" />
    </a>
  );
}

export function ServiceView({ service }: { service: ServicePage }) {
  return (
    <article className={cn(glassPanel, "flex flex-col gap-8 p-5 sm:p-6 md:p-12")}>
      <header className="flex max-w-3xl flex-col gap-4">
        <p className="font-mono text-mono-md font-medium tracking-wider text-violet-soft uppercase">
          Servicios
        </p>
        <h1 className="text-balance font-display text-display-md-mobile font-semibold text-ivory md:text-display-md">
          {service.h1}
        </h1>
        <p className="text-pretty font-body text-body-lg text-cream">{service.lead}</p>
        <WhatsAppCta topic={service.cta} label="Cotizar por WhatsApp" />
      </header>

      <section className="max-w-3xl">
        <h2 className="font-headline text-headline-md font-medium text-ivory">Qué problema resuelve</h2>
        <p className="mt-3 font-body text-body-md leading-relaxed text-mist">{service.problem}</p>
      </section>

      <section className="max-w-3xl">
        <h2 className="font-headline text-headline-md font-medium text-ivory">Qué obtienes</h2>
        <ul className="mt-3 flex flex-col gap-2">
          {service.benefits.map((item) => (
            <li key={item} className="font-body text-body-md text-mist">
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="max-w-3xl">
        <h2 className="font-headline text-headline-md font-medium text-ivory">Cómo trabajamos</h2>
        <ol className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
          {phases.map((phase) => (
            <li key={phase.title} className="rounded-2xl border border-violet-soft/20 bg-night/40 p-4">
              <p className="font-mono text-mono-sm text-violet-soft">{phase.index}</p>
              <h3 className="mt-1 font-headline text-title-md font-medium text-ivory">{phase.title}</h3>
              <p className="mt-2 font-body text-body-sm text-mist">{phase.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="max-w-3xl">
        <h2 className="font-headline text-headline-md font-medium text-ivory">Preguntas frecuentes</h2>
        <div className="mt-4 flex flex-col gap-3">
          {service.faqs.map((item) => (
            <details key={item.question} className="rounded-2xl border border-violet-soft/25 bg-night/45 px-5 py-4">
              <summary className="cursor-pointer font-headline text-title-md text-ivory">{item.question}</summary>
              <p className="mt-3 font-body text-body-md leading-relaxed text-mist">{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <Related links={service.related} />
    </article>
  );
}

export function ServicesIndex() {
  return (
    <article className={cn(glassPanel, "flex flex-col gap-8 p-5 sm:p-6 md:p-12")}>
      <header className="flex max-w-3xl flex-col gap-4">
        <p className="font-mono text-mono-md font-medium tracking-wider text-violet-soft uppercase">
          WhoAmI
        </p>
        <h1 className="text-balance font-display text-display-md-mobile font-semibold text-ivory md:text-display-md">
          Empresa de desarrollo de software para negocios que necesitan vender y operar
        </h1>
        <p className="text-pretty font-body text-body-lg text-cream">
          Diseñamos y desarrollamos páginas web, tiendas online, sistemas a medida y
          automatizaciones. Atendemos empresas en Huancayo, Junín y el resto del Perú,
          con la conversación comercial por WhatsApp.
        </p>
      </header>
      <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {services.map((service) => (
          <Link
            key={service.slug}
            href={`/servicios/${service.slug}`}
            className="rounded-2xl border border-violet-soft/25 bg-night/40 p-5 transition-colors hover:border-violet-soft/50"
          >
            <h2 className="font-headline text-headline-md font-medium text-ivory">{service.h1}</h2>
            <p className="mt-2 font-body text-body-md text-mist">{service.description}</p>
          </Link>
        ))}
      </section>
      <WhatsAppCta label="Cuéntanos qué necesitas" />
    </article>
  );
}

export function ProjectsIndex() {
  return (
    <article className={cn(glassPanel, "flex flex-col gap-8 p-5 sm:p-6 md:p-12")}>
      <header className="max-w-3xl">
        <h1 className="text-balance font-display text-display-md-mobile font-semibold text-ivory md:text-display-md">
          Proyectos de desarrollo web y sistemas en producción
        </h1>
        <p className="mt-4 font-body text-body-lg text-cream">
          Casos publicados por WhoAmI: sitios corporativos, estudios de arquitectura,
          tiendas y un sistema operativo de campo. Cada enlace abre el proyecto real.
        </p>
      </header>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {projects.map((project) => (
          <article key={project.id} className="overflow-hidden rounded-2xl border border-violet-soft/25 bg-night/40">
            <div className="relative aspect-[16/10]">
              <Image
                src={project.image}
                alt={project.alt}
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                className="object-cover object-top"
              />
            </div>
            <div className="flex flex-col gap-3 p-5">
              <p className="font-mono text-mono-sm text-violet-soft">{project.eyebrow}</p>
              <h2 className="font-headline text-headline-md font-medium text-ivory">{project.title}</h2>
              <p className="font-body text-body-md text-mist">{project.body}</p>
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-fit font-label text-label-md font-bold text-cream hover:text-violet-soft"
              >
                {project.cta}
              </a>
            </div>
          </article>
        ))}
      </div>
      <Related
        links={[
          { href: "/servicios/diseno-web", label: "Diseño de páginas web" },
          { href: "/servicios/tiendas-online", label: "Tiendas online" },
          { href: "/servicios/sistemas-empresariales", label: "Sistemas empresariales" },
        ]}
      />
    </article>
  );
}

export function AboutPage() {
  return (
    <article className={cn(glassPanel, "flex max-w-none flex-col gap-8 p-5 sm:p-6 md:p-12")}>
      <header className="max-w-3xl">
        <h1 className="text-balance font-display text-display-md-mobile font-semibold text-ivory md:text-display-md">
          WhoAmI, software para empresas en Huancayo, Junín y Perú
        </h1>
        <p className="mt-4 font-body text-body-lg text-cream">
          Somos un estudio que diseña y desarrolla páginas web, tiendas online y sistemas
          a medida. La atención comercial es directa por WhatsApp. No publicamos una
          oficina física: el trabajo se define, se construye y se entrega en remoto con
          empresas de Huancayo, Junín y otras ciudades del Perú.
        </p>
      </header>
      <section className="max-w-3xl">
        <h2 className="font-headline text-headline-md font-medium text-ivory">Cómo encargar un proyecto</h2>
        <p className="mt-3 font-body text-body-md leading-relaxed text-mist">
          Cuéntanos qué vendes y qué hoy te hace perder consultas o tiempo operativo.
          A partir de eso proponemos una página, una tienda, un sistema o una
          automatización, con el alcance escrito antes de construir de más.
        </p>
        <div className="mt-5">
          <WhatsAppCta topic="un proyecto con WhoAmI" label="Escribir por WhatsApp" />
        </div>
      </section>
      <Related
        links={[
          { href: "/servicios", label: "Ver servicios" },
          { href: "/proyectos", label: "Ver proyectos" },
          { href: "/blog/como-elegir-una-empresa-de-desarrollo-web", label: "Cómo elegir un equipo de desarrollo" },
        ]}
      />
    </article>
  );
}

export function BlogIndex() {
  return (
    <article className={cn(glassPanel, "flex flex-col gap-8 p-5 sm:p-6 md:p-12")}>
      <header className="max-w-3xl">
        <h1 className="text-balance font-display text-display-md-mobile font-semibold text-ivory md:text-display-md">
          Guías para decidir tu presencia digital
        </h1>
        <p className="mt-4 font-body text-body-lg text-cream">
          Artículos de WhoAmI para quien está evaluando una página web, una tienda o un
          equipo de desarrollo. El archivo técnico más amplio sigue en el{" "}
          <a
            href="https://blog-whoami.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-violet-soft underline-offset-2 hover:underline"
          >
            blog técnico de WhoAmI
          </a>
          .
        </p>
      </header>
      <div className="grid grid-cols-1 gap-4">
        {articles.map((article) => (
          <Link
            key={article.slug}
            href={`/blog/${article.slug}`}
            className="rounded-2xl border border-violet-soft/25 bg-night/40 p-5 hover:border-violet-soft/50"
          >
            <time dateTime={article.published} className="font-mono text-mono-sm text-violet-soft">
              {article.published}
            </time>
            <h2 className="mt-2 font-headline text-headline-md font-medium text-ivory">{article.h1}</h2>
            <p className="mt-2 font-body text-body-md text-mist">{article.description}</p>
          </Link>
        ))}
      </div>
    </article>
  );
}

export function ArticleView({ article }: { article: ArticlePage }) {
  return (
    <article className={cn(glassPanel, "flex flex-col gap-8 p-5 sm:p-6 md:p-12")}>
      <header className="max-w-3xl">
        <p className="font-body text-body-sm text-mist">
          <time dateTime={article.published}>{article.published}</time>
          <span> · WhoAmI</span>
        </p>
        <h1 className="mt-3 text-balance font-display text-display-md-mobile font-semibold text-ivory md:text-display-md">
          {article.h1}
        </h1>
        <p className="mt-4 font-body text-body-lg text-cream">{article.description}</p>
      </header>
      <div className="flex max-w-3xl flex-col gap-8">
        {article.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="font-headline text-headline-md font-medium text-ivory">{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-3 font-body text-body-md leading-relaxed text-mist">
                {paragraph}
              </p>
            ))}
          </section>
        ))}
      </div>
      <WhatsAppCta label="Consultar tu caso por WhatsApp" />
      <Related links={article.related} />
    </article>
  );
}
