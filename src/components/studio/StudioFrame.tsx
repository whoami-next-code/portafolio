"use client";

import { useState } from "react";
import { Icon } from "@/components/Icon";
import { Logo } from "@/components/navigation/Logo";
import { ExperienceHud } from "@/components/studio/ExperienceHud";
import { Experience } from "@/experience/Experience";
import { navLinks, projects } from "@/lib/content";
import { focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";

const rail = [
  { icon: "home", label: "Inicio", href: "#inicio" },
  { icon: "grid_view", label: "Servicios", href: "#servicios" },
  { icon: "folder_open", label: "Proyectos", href: "#proyectos" },
  { icon: "code", label: "Capacidades", href: "#capacidades" },
  { icon: "group", label: "Nosotros", href: "#nosotros" },
];

const offerings = [
  { icon: "language", label: "Sitios web que presentan la marca y convierten visitas." },
  { icon: "storefront", label: "Tiendas y catálogos listos para vender." },
  { icon: "terminal", label: "Sistemas a medida para el trabajo diario." },
];

const WHATSAPP =
  "https://wa.me/51931005970?text=Hola%20WhoAmI%2C%20quiero%20conversar%20sobre%20un%20proyecto%20tecnol%C3%B3gico.";

export function StudioFrame() {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const project = projects[index] ?? projects[0];
  const total = String(projects.length).padStart(2, "0");
  const current = String(index + 1).padStart(2, "0");

  function step(direction: -1 | 1) {
    setIndex((value) => (value + direction + projects.length) % projects.length);
  }

  return (
    <section className="relative overflow-hidden rounded-[28px] border border-white/75 bg-ivory/95 shadow-[0_30px_80px_rgba(32,32,39,0.14)] backdrop-blur-md">
      <header className="relative z-30 flex items-center justify-between gap-3 px-4 pt-4 md:px-6">
        <a href="#inicio" className={cn("flex items-center gap-2.5 text-light-on-surface", focusRing)}>
          <Logo />
          <span className="text-[11px] tracking-[0.22em] uppercase">WhoAmI</span>
        </a>

        <nav
          aria-label="Principal"
          className="hidden items-center gap-1 rounded-full border border-light-outline-variant/60 bg-light-surface-container-lowest/90 px-1.5 py-1.5 shadow-sm md:flex"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-[12px] transition-colors",
                focusRing,
                item.active
                  ? "bg-light-primary text-light-on-primary"
                  : "text-light-on-surface hover:bg-light-surface-container",
              )}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-3 rounded-full bg-light-primary py-1.5 pr-1.5 pl-4 text-[12px] font-medium text-light-on-primary md:inline-flex"
          >
            Iniciar un proyecto
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-light-on-surface">
              <Icon name="arrow_forward" className="text-[16px]" />
            </span>
          </a>
          <button
            type="button"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-light-outline-variant/70 bg-white text-light-on-surface md:hidden"
          >
            <Icon name={open ? "close" : "menu"} className="text-title-md" />
          </button>
        </div>
      </header>

      {open ? (
        <div className="relative z-30 mx-4 mt-3 rounded-2xl border border-light-outline-variant/70 bg-white p-4 shadow-lg md:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="font-title text-title-md font-bold text-light-on-surface"
              >
                {item.label}
              </a>
            ))}
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center rounded-full bg-light-primary px-4 py-3 text-sm font-medium text-light-on-primary"
            >
              Iniciar un proyecto
            </a>
          </div>
        </div>
      ) : null}

      <div className="relative flex flex-col lg:block">
        {/* Single Responsive 3D Stage (flow on mobile/tablet, right hero stage on desktop) */}
        <div className="order-2 mx-4 mb-4 h-[280px] overflow-hidden rounded-2xl border border-white/80 bg-warm-beige shadow-inner sm:h-[340px] lg:absolute lg:inset-y-0 lg:right-0 lg:z-0 lg:order-none lg:m-0 lg:h-full lg:w-[64%] lg:rounded-none lg:border-0 lg:shadow-none">
          <div className="relative h-full w-full">
            <Experience className="h-full w-full" />
            <ExperienceHud />
          </div>
        </div>
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-[1] hidden w-[64%] bg-gradient-to-r from-ivory via-ivory/45 to-transparent lg:block"
          style={{
            maskImage: "linear-gradient(to right, black 0%, transparent 38%)",
            WebkitMaskImage: "linear-gradient(to right, black 0%, transparent 38%)",
          }}
          aria-hidden="true"
        />

        <div
          id="inicio"
          className="relative z-20 order-1 flex flex-col gap-6 px-4 py-8 md:px-7 md:py-10 lg:pointer-events-none lg:min-h-[540px] lg:flex-row lg:items-center"
        >
        <aside
          aria-label="Atajos"
          className="pointer-events-auto hidden h-[320px] w-14 shrink-0 flex-col items-center justify-between rounded-full border border-light-outline-variant/70 bg-white/90 py-2 shadow-lg sm:flex"
        >
          <div className="flex flex-col gap-1.5">
            {rail.map((item, railIndex) => (
              <a
                key={item.label}
                href={item.href}
                aria-label={item.label}
                className={cn(
                  "flex h-9 w-9 items-center justify-center rounded-full transition-colors",
                  focusRing,
                  railIndex === 0
                    ? "bg-light-primary text-light-on-primary"
                    : "text-light-on-surface hover:bg-light-surface-container",
                )}
              >
                <Icon name={item.icon} className="text-[18px]" />
              </a>
            ))}
          </div>
          <div className="flex flex-col items-center gap-2 pb-1">
            <a
              href="#proyectos"
              aria-label="Ver proyectos"
              className={cn(
                "flex h-9 w-9 items-center justify-center rounded-full bg-light-primary text-light-on-primary",
                focusRing,
              )}
            >
              <Icon name="play_arrow" className="text-[18px]" />
            </a>
            <span className="text-[10px] tracking-[0.14em] text-light-on-surface">REEL</span>
          </div>
        </aside>

        <div className="pointer-events-auto max-w-[34rem] rounded-2xl border border-white/60 bg-ivory/75 p-4 text-light-on-surface shadow-sm backdrop-blur-md sm:p-5 lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none lg:backdrop-blur-none">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-light-outline-variant/60 bg-white/80 px-3 py-1 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-deep-violet" />
            <span className="font-mono text-[11px] tracking-[0.18em] text-light-on-surface-variant uppercase">
              Desarrollo — Diseño — Tecnología
            </span>
          </div>
          <h1 className="font-display text-[clamp(2.4rem,5vw,4.2rem)] leading-[0.98] font-semibold tracking-[-0.03em]">
            Páginas que impulsan{" "}
            <span className="text-deep-violet">negocios.</span>
          </h1>
          <p className="mt-5 max-w-[42ch] font-body text-[15px] leading-relaxed text-light-on-surface-variant md:text-[17px]">
            Diseñamos y desarrollamos soluciones digitales que conectan marcas, personas y
            tecnología para crear nuevas oportunidades.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#servicios"
              className={cn(
                "inline-flex items-center gap-2 rounded-full bg-light-primary px-5 py-3 text-sm font-medium text-light-on-primary transition-transform hover:-translate-y-0.5 hover:bg-deep-violet",
                focusRing,
              )}
            >
              Conoce nuestros servicios
              <Icon name="arrow_forward" className="text-[16px]" />
            </a>
            <a
              href="#proyectos"
              className={cn(
                "inline-flex items-center gap-2 rounded-full border border-light-outline-variant/70 bg-white/90 px-5 py-3 text-sm font-medium text-light-on-surface transition-colors hover:bg-soft-gray",
                focusRing,
              )}
            >
              <Icon name="play_circle" className="text-[18px]" />
              Ver showreel
            </a>
          </div>
          <a
            href="#nosotros"
            className="mt-6 hidden items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-light-on-surface-variant uppercase transition-colors hover:text-deep-violet lg:inline-flex"
          >
            <Icon name="south" className="animate-bounce text-[15px]" />
            <span>Desliza para explorar</span>
          </a>
        </div>
        </div>
      </div>

      <div className="relative z-30 grid grid-cols-12 items-stretch gap-3 px-3 pb-4 md:px-5 md:pb-5">
        <article className="col-span-12 flex flex-col justify-between rounded-[22px] border border-white/80 bg-white p-3 shadow-lg lg:col-span-5">
          <div className="flex gap-3">
            <img
              src={project.image}
              alt={project.alt}
              className="h-28 w-36 shrink-0 rounded-2xl object-cover"
            />
            <div className="min-w-0">
              <div className="flex items-center justify-between gap-3">
                <p className="text-[10px] tracking-[0.16em] text-light-on-surface-variant uppercase">
                  Proyecto destacado
                </p>
                <p className="text-[11px] text-light-on-surface-variant">
                  {current} / {total}
                </p>
              </div>
              <h2 className="mt-1 font-display text-2xl leading-tight text-light-on-surface">
                {project.title}
              </h2>
              <p className="mt-1 line-clamp-2 text-sm leading-snug text-light-on-surface-variant">
                {project.body}
              </p>
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between border-t border-light-outline-variant/50 pt-3">
            <a
              href="#proyectos"
              className="inline-flex items-center gap-1 text-sm font-medium text-light-on-surface hover:underline"
            >
              Ver proyecto
              <Icon name="arrow_forward" className="text-[15px]" />
            </a>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Proyecto anterior"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-light-outline-variant/70 bg-white text-light-on-surface"
              >
                <Icon name="chevron_left" className="text-[16px]" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Siguiente proyecto"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-light-primary text-light-on-primary"
              >
                <Icon name="chevron_right" className="text-[16px]" />
              </button>
            </div>
          </div>
        </article>

        <section className="col-span-12 rounded-[22px] border border-white/80 bg-white p-4 shadow-lg lg:col-span-4">
          <p className="text-[10px] tracking-[0.16em] text-light-on-surface-variant uppercase">
            Servicios
          </p>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {offerings.map((item) => (
              <div key={item.label} className="rounded-2xl bg-light-surface-container px-2.5 py-3">
                <Icon name={item.icon} className="text-[18px] text-light-on-surface" />
                <p className="mt-3 text-[13px] leading-snug text-light-on-surface">{item.label}</p>
              </div>
            ))}
          </div>
        </section>

        <aside className="col-span-12 flex flex-col justify-between rounded-[22px] bg-light-primary-container p-5 text-light-on-primary-container shadow-lg lg:col-span-3">
          <Icon name="deployed_code" className="text-subtle-silver" />
          <div>
            <p className="font-display text-[1.7rem] leading-[1.05]">
              Traigamos tu próximo sitio a producción.
            </p>
            <p className="mt-2 text-sm text-subtle-silver">
              Cuéntanos el proyecto por WhatsApp. Respondemos en menos de 24 horas.
            </p>
          </div>
          <div className="mt-4 flex items-end justify-end">
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Solicitar cotización por WhatsApp"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-light-on-surface"
            >
              <Icon name="arrow_outward" className="text-[18px]" />
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
}
