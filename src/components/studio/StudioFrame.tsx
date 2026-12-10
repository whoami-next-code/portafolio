"use client";

import { useState } from "react";
import { Icon } from "@/components/Icon";
import { Logo } from "@/components/navigation/Logo";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { ExperienceHud } from "@/components/studio/ExperienceHud";
import { Experience } from "@/experience/Experience";
import { heroCopy, navLinks, projects, whatsappHref } from "@/lib/content";
import { useExperienceStore } from "@/experience/store";
import { focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";

const rail = [
  { icon: "home", label: "Inicio", href: "#inicio" },
  { icon: "grid_view", label: "Servicios", href: "/servicios" },
  { icon: "folder_open", label: "Proyectos", href: "/proyectos" },
  { icon: "code", label: "Capacidades", href: "#capacidades" },
  { icon: "group", label: "Nosotros", href: "/nosotros" },
];

const offerings = [
  {
    icon: "language",
    label: "Páginas web para presentar tu marca y recibir consultas.",
    href: "/servicios/diseno-web",
  },
  {
    icon: "storefront",
    label: "Tiendas online y catálogos listos para vender.",
    href: "/servicios/tiendas-online",
  },
  {
    icon: "terminal",
    label: "Sistemas a medida para operar ventas e inventario.",
    href: "/servicios/sistemas-empresariales",
  },
];

const cardShell =
  "rounded-[22px] border border-violet-soft/35 bg-night-soft text-ivory shadow-[var(--theme-card-shadow)]";

export function StudioFrame() {
  const [open, setOpen] = useState(false);
  const activeSection = useExperienceStore((state) => state.activeSection);
  const [index, setIndex] = useState(0);
  const project = projects[index] ?? projects[0];
  const total = String(projects.length).padStart(2, "0");
  const current = String(index + 1).padStart(2, "0");

  function step(direction: -1 | 1) {
    setIndex((value) => (value + direction + projects.length) % projects.length);
  }

  return (
    <section className="relative overflow-hidden rounded-[24px] border border-violet-soft/25 bg-night-raised text-ivory shadow-[var(--theme-panel-shadow)] sm:rounded-[28px]">
      <header className="relative z-30 flex items-center justify-between gap-3 border-b border-violet-soft/15 px-3 py-3 sm:px-5 md:px-6">
        <a href="#inicio" className={cn("flex items-center gap-2.5 text-ivory", focusRing)}>
          <Logo />
          <span className="text-[11px] tracking-[0.22em] uppercase">WhoAmI</span>
        </a>

        <nav
          aria-label="Principal"
          className="hidden items-center gap-1 rounded-full border border-violet-soft/25 bg-night-soft px-1.5 py-1.5 shadow-sm lg:flex"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-[12px] transition-colors",
                focusRing,
                item.href === `#${activeSection}`
                  ? "bg-ink text-paper"
                  : "text-cream hover:bg-violet-soft/10",
              )}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-3 rounded-full bg-ink py-1.5 pr-1.5 pl-4 text-[12px] font-medium text-paper md:inline-flex"
          >
            {heroCopy.primaryCta}
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-paper text-ink">
              <Icon name="arrow_forward" className="text-[16px]" />
            </span>
          </a>
          <button
            type="button"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-violet-soft/30 bg-night-soft text-ivory lg:hidden"
          >
            <Icon name={open ? "close" : "menu"} className="text-title-md" />
          </button>
        </div>
      </header>

      {open ? (
        <div className="relative z-30 mx-3 mt-3 rounded-2xl border border-violet-soft/25 bg-night-soft p-4 shadow-lg sm:mx-4 lg:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="font-title text-title-md font-bold text-ivory"
              >
                {item.label}
              </a>
            ))}
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center rounded-full bg-ink px-4 py-3 text-sm font-medium text-paper"
            >
              {heroCopy.primaryCta}
            </a>
          </div>
        </div>
      ) : null}

      {/* Hero: rail + copy | escena 3D enmarcada */}
      <div
        id="inicio"
        className="grid grid-cols-1 items-center gap-5 px-3 py-5 sm:gap-6 sm:px-5 sm:py-6 md:px-6 lg:grid-cols-2 lg:gap-8 lg:py-8"
      >
        <div className="flex items-center gap-4 sm:gap-5 lg:pr-2">
          <aside
            aria-label="Atajos"
            className="hidden h-[300px] w-14 shrink-0 flex-col items-center justify-between rounded-full border border-violet-soft/25 bg-night-soft py-2 shadow-[var(--theme-card-shadow)] lg:flex"
          >
            <div className="flex flex-col gap-1.5">
              {rail.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  aria-label={item.label}
                  className={cn(
                    "flex h-9 w-9 items-center justify-center rounded-full transition-colors",
                    focusRing,
                    item.href === `#${activeSection}`
                      ? "bg-ink text-paper"
                      : "text-cream hover:bg-violet-soft/15",
                  )}
                >
                  <Icon name={item.icon} className="text-[18px]" />
                </a>
              ))}
            </div>
            <a
              href="#proyectos"
              aria-label="Ver proyectos"
              className={cn(
                "mb-1 flex h-9 w-9 items-center justify-center rounded-full bg-ink text-paper",
                focusRing,
              )}
            >
              <Icon name="folder_open" className="text-[18px]" />
            </a>
          </aside>

          <div className="flex min-w-0 flex-col justify-center text-ivory">
            <div className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-violet-soft/30 bg-night-soft px-3 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-violet-soft" />
              <span className="font-mono text-[11px] tracking-[0.16em] text-cream uppercase">
                {heroCopy.eyebrow}
              </span>
            </div>
            <h1 className="max-w-[16ch] font-display text-[clamp(2.25rem,4.8vw,3.75rem)] leading-[0.98] font-semibold tracking-[-0.03em]">
              {heroCopy.titleLead}{" "}
              <span className="text-violet-soft">{heroCopy.titleAccent}</span>
            </h1>
            <p className="mt-4 max-w-[42ch] font-body text-[15px] leading-relaxed text-mist md:text-[16px]">
              {heroCopy.body}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-paper transition-transform hover:-translate-y-0.5",
                  focusRing,
                )}
              >
                {heroCopy.primaryCta}
                <Icon name="arrow_forward" className="text-[16px]" />
              </a>
              <a
                href="#proyectos"
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border border-violet-soft/45 bg-night-soft px-5 py-3 text-sm font-medium text-ivory transition-colors hover:border-violet-soft hover:bg-violet-soft/10",
                  focusRing,
                )}
              >
                {heroCopy.secondaryCta}
              </a>
            </div>
          </div>
        </div>

        <div className="relative h-[280px] overflow-hidden rounded-[22px] border border-violet-soft/30 bg-graphite shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)] sm:h-[340px] lg:h-[420px]">
          <Experience className="h-full w-full" />
          <ExperienceHud />
        </div>
      </div>

      <div className="grid grid-cols-1 items-stretch gap-3 border-t border-violet-soft/15 px-3 py-3 sm:px-5 sm:py-4 md:grid-cols-2 lg:grid-cols-12 lg:gap-4 md:px-6">
        <article className={cn(cardShell, "flex flex-col justify-between p-4 lg:col-span-5")}>
          <div className="flex gap-3 max-[420px]:flex-col">
            <img
              src={project.image}
              alt={project.alt}
              className="h-28 w-36 shrink-0 rounded-xl border border-violet-soft/25 object-cover object-top max-[420px]:h-40 max-[420px]:w-full"
            />
            <div className="min-w-0">
              <div className="flex items-center justify-between gap-3">
                <p className="text-[10px] tracking-[0.16em] text-violet-soft uppercase">
                  Proyecto destacado
                </p>
                <p className="text-[11px] text-mist">
                  {current} / {total}
                </p>
              </div>
              <h2 className="mt-1 font-display text-[1.4rem] leading-tight text-ivory sm:text-2xl">
                {project.title}
              </h2>
              <p className="mt-1 line-clamp-2 text-sm leading-snug text-mist">
                {project.body}
              </p>
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between border-t border-violet-soft/20 pt-3">
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium text-cream hover:text-violet-soft"
            >
              Ver sitio
              <Icon name="open_in_new" className="text-[15px]" />
            </a>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Proyecto anterior"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-violet-soft/30 bg-night text-ivory"
              >
                <Icon name="chevron_left" className="text-[16px]" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Siguiente proyecto"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-deep-violet text-paper"
              >
                <Icon name="chevron_right" className="text-[16px]" />
              </button>
            </div>
          </div>
        </article>

        <section className={cn(cardShell, "p-4 lg:col-span-4")}>
          <p className="text-[10px] tracking-[0.16em] text-violet-soft uppercase">
            Servicios
          </p>
          <div className="mt-3 grid grid-cols-1 gap-2 min-[520px]:grid-cols-3 md:grid-cols-1 xl:grid-cols-3">
            {offerings.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="rounded-xl border border-violet-soft/30 bg-deep-violet/10 px-2.5 py-3 transition-colors hover:border-violet-soft/60 hover:bg-violet-soft/15"
              >
                <Icon name={item.icon} className="text-[18px] text-violet-soft" />
                <p className="mt-2.5 text-[12px] leading-snug text-ivory">{item.label}</p>
              </a>
            ))}
          </div>
        </section>

        <aside className="flex flex-col justify-between rounded-[22px] bg-deep-violet p-5 text-paper shadow-[var(--theme-card-shadow)] md:col-span-2 lg:col-span-3">
          <Icon name="deployed_code" className="text-paper/80" />
          <div>
            <p className="font-display text-[1.5rem] leading-[1.05] sm:text-[1.65rem]">
              Cotiza tu página web o sistema hoy.
            </p>
            <p className="mt-2 text-sm text-paper/80">
              Te respondemos por WhatsApp con alcance y siguiente paso.
            </p>
          </div>
          <div className="mt-4 flex items-end justify-end">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Solicitar cotización por WhatsApp"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-paper text-ink"
            >
              <Icon name="arrow_outward" className="text-[18px]" />
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
}
