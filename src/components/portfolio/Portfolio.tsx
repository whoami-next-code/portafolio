"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Icon } from "@/components/Icon";
import { projects, whatsappHref } from "@/lib/content";
import { eyebrowMono, focusRing, glassPanel } from "@/lib/styles";
import { cn } from "@/lib/utils";

const card =
  "group rounded-2xl border border-violet-soft/20 bg-night/45 text-left text-ivory transition-all duration-state-change ease-state-change hover:-translate-y-1 hover:border-violet-soft/55 hover:bg-night/70 hover:shadow-[0_18px_50px_-24px_rgba(85,65,165,0.65)]";

function Eyebrow({ tone, children }: { tone: string; children: string }) {
  return (
    <span
      className={cn(
        "font-mono text-mono-md font-medium",
        tone === "blue" ? "text-electric-blue" : "text-deep-violet",
      )}
    >
      {children}
    </span>
  );
}

function ProjectFrame({
  src,
  alt,
  aspectClass,
  liveLabel = "En vivo",
}: {
  src: string;
  alt: string;
  aspectClass: string;
  liveLabel?: string;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-violet-soft/20 bg-night shadow-sm">
      <div className="flex items-center gap-1.5 border-b border-violet-soft/20 bg-night-soft px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-violet-soft/70" />
        <span className="h-2 w-2 rounded-full bg-cream/50" />
        <span className="h-2 w-2 rounded-full bg-cream/30" />
        <span className="ml-auto font-mono text-[10px] tracking-[0.14em] text-violet-soft uppercase">
          {liveLabel}
        </span>
      </div>
      <Image
        src={src}
        alt={alt}
        width={960}
        height={600}
        unoptimized
        className={cn(
          aspectClass,
          "w-full object-cover object-top transition-transform duration-surface-enter ease-surface-enter group-hover:scale-[1.02]",
        )}
      />
    </div>
  );
}

export function Portfolio() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const lead = projects.find((project) => project.variant === "lead");
  const wide = projects.find((project) => project.variant === "wide");
  const compact = projects.find((project) => project.variant === "compact");
  const system = projects.find((project) => project.variant === "system");
  const feature = projects.find((project) => project.variant === "feature");
  const extras = projects.filter((project) => project.variant === "showcase");

  const activeProject =
    selectedIndex !== null ? (projects[selectedIndex] ?? null) : null;

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedIndex(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex]);

  if (!lead || !wide || !compact || !system) return null;

  function openProjectById(id: string) {
    const idx = projects.findIndex((p) => p.id === id);
    if (idx >= 0) setSelectedIndex(idx);
  }

  function stepModal(dir: -1 | 1) {
    setSelectedIndex((prev) =>
      prev === null ? 0 : (prev + dir + projects.length) % projects.length,
    );
  }

  return (
    <section
      id="proyectos"
      className={cn(
        glassPanel,
        "flex flex-col gap-8 p-5 sm:gap-10 sm:p-6 md:p-12 lg:p-14",
      )}
    >
      <div className="flex flex-col justify-between gap-6 border-b border-violet-soft/20 pb-8 md:flex-row md:items-end">
        <div className="flex max-w-2xl flex-col gap-3">
          <span className={eyebrowMono}>Portafolio en producción</span>
          <h2 className="text-balance font-display text-display-md-mobile font-semibold text-ivory md:text-display-md">
            Proyectos reales, enlaces reales.
          </h2>
        </div>
        <p className="max-w-md text-pretty font-body text-body-md text-mist">
          Seis productos desplegados. Cada tarjeta abre el detalle y el enlace
          al sitio o panel en vivo.
        </p>
      </div>

      <button
        type="button"
        onClick={() => openProjectById(lead.id)}
        className={cn(
          card,
          "grid grid-cols-1 items-center gap-8 p-6 md:p-8 lg:grid-cols-12",
          focusRing,
        )}
      >
        <div className="lg:col-span-7">
          {"gallery" in lead && lead.gallery ? (
            <div className="grid grid-cols-12 gap-2">
              <div className="col-span-12 sm:col-span-8">
                <ProjectFrame
                  src={lead.gallery[0].src}
                  alt={lead.gallery[0].alt}
                  aspectClass="aspect-[16/10]"
                />
              </div>
              <div className="col-span-12 grid grid-cols-2 gap-2 sm:col-span-4 sm:grid-cols-1">
                {lead.gallery.slice(1).map((shot) => (
                  <ProjectFrame
                    key={shot.src}
                    src={shot.src}
                    alt={shot.alt}
                    aspectClass="aspect-[16/10] sm:aspect-[4/3]"
                  />
                ))}
              </div>
            </div>
          ) : (
            <ProjectFrame src={lead.image} alt={lead.alt} aspectClass="aspect-[16/10]" />
          )}
        </div>
        <div className="flex flex-col justify-between gap-6 lg:col-span-5">
          <div className="flex flex-col gap-3">
            <Eyebrow tone={lead.tone}>{lead.eyebrow}</Eyebrow>
            <h3 className="font-headline text-headline-lg-mobile font-medium text-ivory md:text-headline-lg">
              {lead.title}
            </h3>
            <p className="text-pretty font-body text-body-lg text-mist">
              {lead.body}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {lead.scope.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-violet-soft/30 bg-deep-violet/20 px-3 py-1 font-label text-label-sm font-bold text-violet-soft"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between border-t border-violet-soft/20 pt-4">
            <span className="font-label text-label-lg font-bold text-ivory">
              {lead.cta}
            </span>
            <Icon
              name="north_east"
              className="text-title-lg text-mist transition-colors duration-state-change group-hover:text-deep-violet"
            />
          </div>
        </div>
      </button>

      <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
        <button
          type="button"
          onClick={() => openProjectById(wide.id)}
          className={cn(
            card,
            "flex h-full flex-col justify-between gap-6 p-6 lg:col-span-7",
            focusRing,
          )}
        >
          <ProjectFrame src={wide.image} alt={wide.alt} aspectClass="aspect-[16/10]" />
          <div className="flex w-full items-start justify-between gap-4">
            <div className="flex flex-col gap-1.5">
              <Eyebrow tone={wide.tone}>{wide.eyebrow}</Eyebrow>
              <h3 className="font-headline text-headline-md font-medium text-ivory">
                {wide.title}
              </h3>
              <p className="text-pretty font-body text-body-md text-mist">
                {wide.body}
              </p>
            </div>
            <Icon
              name="north_east"
              className="shrink-0 text-title-lg text-mist transition-colors duration-state-change group-hover:text-deep-violet"
            />
          </div>
        </button>

        <button
          type="button"
          onClick={() => openProjectById(compact.id)}
          className={cn(
            card,
            "flex h-full flex-col justify-between gap-6 p-6 lg:col-span-5",
            focusRing,
          )}
        >
          <ProjectFrame src={compact.image} alt={compact.alt} aspectClass="aspect-[4/3]" />
          <div className="flex w-full items-start justify-between gap-4">
            <div className="flex flex-col gap-1.5">
              <Eyebrow tone={compact.tone}>{compact.eyebrow}</Eyebrow>
              <h3 className="font-headline text-headline-md font-medium text-ivory">
                {compact.title}
              </h3>
              <p className="text-balance font-body text-body-md text-mist">
                {compact.body}
              </p>
            </div>
            <Icon
              name="north_east"
              className="shrink-0 text-title-lg text-mist transition-colors duration-state-change group-hover:text-deep-violet"
            />
          </div>
        </button>
      </div>

      <button
        type="button"
        onClick={() => openProjectById(system.id)}
        className={cn(
          card,
          "grid grid-cols-1 items-center gap-8 p-6 md:p-8 lg:grid-cols-12",
          focusRing,
        )}
      >
        <div className="order-2 flex flex-col justify-between gap-6 lg:order-1 lg:col-span-5">
          <div className="flex flex-col gap-3">
            <Eyebrow tone={system.tone}>{system.eyebrow}</Eyebrow>
            <h3 className="font-headline text-headline-lg-mobile font-medium text-ivory md:text-headline-lg">
              {system.title}
            </h3>
            <p className="text-pretty font-body text-body-lg text-mist">
              {system.body}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {system.scope.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-violet-soft/30 bg-deep-violet/20 px-3 py-1 font-label text-label-sm font-bold text-violet-soft"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between border-t border-violet-soft/20 pt-4">
            <span className="font-label text-label-lg font-bold text-ivory">
              {system.cta}
            </span>
            <Icon
              name="north_east"
              className="text-title-lg text-mist transition-colors duration-state-change group-hover:text-deep-violet"
            />
          </div>
        </div>
        <div className="order-1 lg:order-2 lg:col-span-7">
          <ProjectFrame src={system.image} alt={system.alt} aspectClass="aspect-[16/10]" />
        </div>
      </button>

      {feature ? (
        <button
          type="button"
          onClick={() => openProjectById(feature.id)}
          className={cn(
            card,
            "grid grid-cols-1 items-center gap-8 p-6 md:p-8 lg:grid-cols-12",
            focusRing,
          )}
        >
          <div className="lg:col-span-5">
            <ProjectFrame
              src={feature.image}
              alt={feature.alt}
              aspectClass="aspect-[16/10]"
            />
          </div>
          <div className="flex flex-col justify-between gap-6 lg:col-span-7">
            <div className="flex flex-col gap-3">
              <Eyebrow tone={feature.tone}>{feature.eyebrow}</Eyebrow>
              <h3 className="font-headline text-headline-lg-mobile font-medium text-ivory md:text-headline-lg">
                {feature.title}
              </h3>
              <p className="text-pretty font-body text-body-lg text-mist">
                {feature.body}
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {feature.scope.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-violet-soft/30 bg-deep-violet/20 px-3 py-1 font-label text-label-sm font-bold text-violet-soft"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-between border-t border-violet-soft/20 pt-4">
              <span className="font-label text-label-lg font-bold text-ivory">
                {feature.cta}
              </span>
              <Icon
                name="north_east"
                className="text-title-lg text-mist transition-colors duration-state-change group-hover:text-deep-violet"
              />
            </div>
          </div>
        </button>
      ) : null}

      {extras.map((project) => (
        <button
          key={project.id}
          type="button"
          onClick={() => openProjectById(project.id)}
          className={cn(
            card,
            "grid grid-cols-1 items-center gap-8 p-6 md:p-8 lg:grid-cols-12",
            focusRing,
          )}
        >
          <div className="lg:col-span-7">
            <ProjectFrame
              src={project.image}
              alt={project.alt}
              aspectClass="aspect-[16/10]"
            />
          </div>
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="flex flex-col gap-3">
              <Eyebrow tone={project.tone}>{project.eyebrow}</Eyebrow>
              <h3 className="font-headline text-headline-lg-mobile font-medium text-ivory md:text-headline-lg">
                {project.title}
              </h3>
              <p className="text-pretty font-body text-body-lg text-mist">
                {project.body}
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {project.scope.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-violet-soft/30 bg-deep-violet/20 px-3 py-1 font-label text-label-sm font-bold text-violet-soft"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-between border-t border-violet-soft/20 pt-4">
              <span className="font-label text-label-lg font-bold text-ivory">
                {project.cta}
              </span>
              <Icon
                name="north_east"
                className="text-title-lg text-mist transition-colors duration-state-change group-hover:text-deep-violet"
              />
            </div>
          </div>
        </button>
      ))}

      {activeProject ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-graphite/60 p-4 backdrop-blur-sm"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative max-h-[min(92vh,880px)] w-full max-w-3xl overflow-y-auto rounded-[26px] border border-violet-soft/30 bg-night-raised p-5 shadow-[0_0_80px_-20px_rgba(85,65,165,0.55)] md:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-violet-soft/20 pb-4">
              <div className="flex flex-col gap-1">
                <Eyebrow tone={activeProject.tone}>{activeProject.eyebrow}</Eyebrow>
                <h3
                  id="project-modal-title"
                  className="font-display text-headline-lg-mobile font-semibold text-ivory md:text-headline-lg"
                >
                  {activeProject.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Cerrar detalle del proyecto"
                onClick={() => setSelectedIndex(null)}
                className={cn(
                  "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-violet-soft/30 bg-night text-ivory hover:bg-deep-violet",
                  focusRing,
                )}
              >
                <Icon name="close" className="text-title-md" />
              </button>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-12">
              <div className="md:col-span-7">
                {"gallery" in activeProject && activeProject.gallery ? (
                  <div className="flex flex-col gap-2">
                    <ProjectFrame
                      src={activeProject.gallery[0].src}
                      alt={activeProject.gallery[0].alt}
                      aspectClass="aspect-[16/10]"
                    />
                    <div className="grid grid-cols-2 gap-2">
                      {activeProject.gallery.slice(1).map((shot) => (
                        <ProjectFrame
                          key={shot.src}
                          src={shot.src}
                          alt={shot.alt}
                          aspectClass="aspect-[16/10]"
                        />
                      ))}
                    </div>
                  </div>
                ) : (
                  <ProjectFrame
                    src={activeProject.image}
                    alt={activeProject.alt}
                    aspectClass="aspect-[16/10]"
                  />
                )}
              </div>
              <div className="flex flex-col justify-between gap-5 md:col-span-5">
                <div className="flex flex-col gap-4">
                  <p className="font-body text-body-md leading-relaxed text-mist">
                    {activeProject.body}
                  </p>
                  <div className="flex flex-col gap-2">
                    <span className="font-mono text-mono-sm font-medium text-ivory uppercase">
                      Alcance del proyecto
                    </span>
                    <ul className="flex flex-col gap-2">
                      {activeProject.scope.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 font-body text-body-sm text-ivory"
                        >
                          <Icon
                            name="check_circle"
                            className="text-[16px] text-deep-violet"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex flex-col gap-3 border-t border-violet-soft/20 pt-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={activeProject.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        "inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-deep-violet px-4 py-2 font-label text-label-md font-bold text-paper transition-colors hover:bg-violet-soft hover:text-ink sm:flex-none",
                        focusRing,
                      )}
                    >
                      <span>{activeProject.cta}</span>
                      <Icon name="open_in_new" className="text-[15px]" />
                    </a>
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setSelectedIndex(null)}
                      className={cn(
                        "inline-flex items-center justify-center gap-2 rounded-full border border-violet-soft/35 bg-night px-4 py-2 font-label text-label-md font-bold text-ivory transition-colors hover:border-violet-soft/60 hover:bg-deep-violet/30",
                        focusRing,
                      )}
                    >
                      <span>WhatsApp</span>
                    </a>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="truncate font-mono text-[11px] text-mist">
                      {activeProject.href.replace(/^https?:\/\//, "")}
                    </p>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        aria-label="Proyecto anterior"
                        onClick={() => stepModal(-1)}
                        className={cn(
                          "inline-flex h-8 w-8 items-center justify-center rounded-full border border-violet-soft/30 bg-night text-ivory hover:bg-deep-violet",
                          focusRing,
                        )}
                      >
                        <Icon name="chevron_left" className="text-[16px]" />
                      </button>
                      <button
                        type="button"
                        aria-label="Siguiente proyecto"
                        onClick={() => stepModal(1)}
                        className={cn(
                          "inline-flex h-8 w-8 items-center justify-center rounded-full bg-ink text-paper hover:bg-deep-violet",
                          focusRing,
                        )}
                      >
                        <Icon name="chevron_right" className="text-[16px]" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
