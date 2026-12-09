"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Icon } from "@/components/Icon";
import { projects } from "@/lib/content";
import { eyebrowMono, focusRing, glassPanel } from "@/lib/styles";
import { cn } from "@/lib/utils";

const card =
  "group rounded-2xl border border-light-outline-variant/60 bg-white/80 text-left transition-all duration-state-change ease-state-change hover:-translate-y-1 hover:bg-white hover:shadow-lg";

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
}: {
  src: string;
  alt: string;
  aspectClass: string;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-light-outline-variant/50 bg-soft-gray/60 shadow-sm">
      <div className="flex items-center gap-1.5 border-b border-light-outline-variant/40 bg-ivory/90 px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-light-outline-variant" />
        <span className="h-2 w-2 rounded-full bg-light-outline-variant" />
        <span className="h-2 w-2 rounded-full bg-light-outline-variant" />
      </div>
      <Image
        src={src}
        alt={alt}
        width={960}
        height={600}
        unoptimized
        className={cn(
          aspectClass,
          "w-full object-cover transition-transform duration-surface-enter ease-surface-enter group-hover:scale-[1.02]",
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
        "flex flex-col gap-10 bg-ivory/92 p-6 md:p-12 lg:p-14",
      )}
    >
      <div className="flex flex-col justify-between gap-6 border-b border-light-outline-variant/50 pb-8 md:flex-row md:items-end">
        <div className="flex max-w-2xl flex-col gap-3">
          <span className={eyebrowMono}>Portafolio Seleccionado</span>
          <h2 className="text-balance font-display text-display-md-mobile font-semibold text-graphite md:text-display-md">
            Proyectos construidos con precisión.
          </h2>
        </div>
        <p className="max-w-md text-pretty font-body text-body-md text-light-on-surface-variant">
          Casos reales que combinan arquitectura de sistemas, comercio digital e
          identidad contemporánea. Haz clic en cualquiera para inspeccionar su alcance.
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
          <ProjectFrame src={lead.image} alt={lead.alt} aspectClass="aspect-[16/10]" />
        </div>
        <div className="flex flex-col justify-between gap-6 lg:col-span-5">
          <div className="flex flex-col gap-3">
            <Eyebrow tone={lead.tone}>{lead.eyebrow}</Eyebrow>
            <h3 className="font-headline text-headline-lg-mobile font-medium text-graphite md:text-headline-lg">
              {lead.title}
            </h3>
            <p className="text-pretty font-body text-body-lg text-light-on-surface-variant">
              {lead.body}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {lead.scope.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-light-outline-variant/60 bg-ivory px-3 py-1 font-label text-label-sm font-bold text-graphite"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between border-t border-light-outline-variant/50 pt-4">
            <span className="font-label text-label-lg font-bold text-graphite">
              {lead.cta}
            </span>
            <Icon
              name="north_east"
              className="text-title-lg text-light-on-surface-variant transition-colors duration-state-change group-hover:text-deep-violet"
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
              <h3 className="font-headline text-headline-md font-medium text-graphite">
                {wide.title}
              </h3>
              <p className="text-pretty font-body text-body-md text-light-on-surface-variant">
                {wide.body}
              </p>
            </div>
            <Icon
              name="north_east"
              className="shrink-0 text-title-lg text-light-on-surface-variant transition-colors duration-state-change group-hover:text-deep-violet"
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
              <h3 className="font-headline text-headline-md font-medium text-graphite">
                {compact.title}
              </h3>
              <p className="text-balance font-body text-body-md text-light-on-surface-variant">
                {compact.body}
              </p>
            </div>
            <Icon
              name="north_east"
              className="shrink-0 text-title-lg text-light-on-surface-variant transition-colors duration-state-change group-hover:text-deep-violet"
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
            <h3 className="font-headline text-headline-lg-mobile font-medium text-graphite md:text-headline-lg">
              {system.title}
            </h3>
            <p className="text-pretty font-body text-body-lg text-light-on-surface-variant">
              {system.body}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {system.scope.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-light-outline-variant/60 bg-ivory px-3 py-1 font-label text-label-sm font-bold text-graphite"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between border-t border-light-outline-variant/50 pt-4">
            <span className="font-label text-label-lg font-bold text-graphite">
              {system.cta}
            </span>
            <Icon
              name="north_east"
              className="text-title-lg text-light-on-surface-variant transition-colors duration-state-change group-hover:text-deep-violet"
            />
          </div>
        </div>
        <div className="order-1 lg:order-2 lg:col-span-7">
          <ProjectFrame src={system.image} alt={system.alt} aspectClass="aspect-[16/10]" />
        </div>
      </button>

      {/* Interactive Project Detail Modal */}
      {activeProject ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-graphite/60 p-4 backdrop-blur-sm"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-[26px] border border-white/80 bg-ivory p-5 shadow-2xl md:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-light-outline-variant/50 pb-4">
              <div className="flex flex-col gap-1">
                <Eyebrow tone={activeProject.tone}>{activeProject.eyebrow}</Eyebrow>
                <h3
                  id="project-modal-title"
                  className="font-display text-headline-lg-mobile font-semibold text-graphite md:text-headline-lg"
                >
                  {activeProject.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Cerrar detalle del proyecto"
                onClick={() => setSelectedIndex(null)}
                className={cn(
                  "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-light-outline-variant bg-white text-graphite hover:bg-soft-gray",
                  focusRing,
                )}
              >
                <Icon name="close" className="text-title-md" />
              </button>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-12">
              <div className="md:col-span-7">
                <ProjectFrame
                  src={activeProject.image}
                  alt={activeProject.alt}
                  aspectClass="aspect-[16/10]"
                />
              </div>
              <div className="flex flex-col justify-between gap-5 md:col-span-5">
                <div className="flex flex-col gap-4">
                  <p className="font-body text-body-md leading-relaxed text-light-on-surface-variant">
                    {activeProject.body}
                  </p>
                  <div className="flex flex-col gap-2">
                    <span className="font-mono text-mono-sm font-medium text-graphite uppercase">
                      Alcance implementado
                    </span>
                    <ul className="flex flex-col gap-2">
                      {activeProject.scope.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 font-body text-body-sm text-graphite"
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

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-light-outline-variant/50 pt-4">
                  <a
                    href="#contacto"
                    onClick={() => setSelectedIndex(null)}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-full bg-graphite px-4 py-2 font-label text-label-md font-bold text-ivory transition-colors hover:bg-deep-violet",
                      focusRing,
                    )}
                  >
                    <span>Solicitar proyecto similar</span>
                    <Icon name="arrow_forward" className="text-[15px]" />
                  </a>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      aria-label="Proyecto anterior"
                      onClick={() => stepModal(-1)}
                      className={cn(
                        "inline-flex h-8 w-8 items-center justify-center rounded-full border border-light-outline-variant bg-white text-graphite hover:bg-soft-gray",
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
                        "inline-flex h-8 w-8 items-center justify-center rounded-full bg-graphite text-ivory hover:bg-deep-violet",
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
      ) : null}
    </section>
  );
}
