"use client";

import { useState } from "react";
import { Icon } from "@/components/Icon";
import { capabilities } from "@/lib/content";
import { darkArchitecturalPanel, focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";

export function Capabilities() {
  const [selectedId, setSelectedId] = useState<string>(capabilities[0].id);
  const active =
    capabilities.find((item) => item.id === selectedId) ?? capabilities[0];

  return (
    <section
      id="capacidades"
      className={cn(darkArchitecturalPanel, "relative overflow-hidden p-6 md:p-12 lg:p-14")}
    >
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-deep-violet/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col gap-5 lg:col-span-5">
          <span className="font-mono text-mono-md font-medium text-dark-secondary uppercase">
            Capacidades Técnicas
          </span>
          <h2 className="text-balance font-display text-display-md-mobile font-semibold text-ivory md:text-display-md">
            Arquitectura preparada para escalar.
          </h2>
          <p className="text-pretty font-body text-body-md text-soft-gray/85">
            Combinamos estándares modernos de ingeniería frontend, backend e
            infraestructura cloud para garantizar velocidad, mantenibilidad y
            seguridad.
          </p>

          {/* Spotlight Detail Panel for Active Capability */}
          <div className="mt-2 flex flex-col gap-4 rounded-2xl border border-white/15 bg-white/5 p-5 backdrop-blur-md">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-mono-sm text-dark-secondary">
                MÓDULO {active.index} / 06
              </span>
              <Icon
                name={active.icon}
                className={cn(
                  "text-title-lg",
                  active.tone === "blue" ? "text-electric-blue" : "text-dark-secondary",
                )}
              />
            </div>
            <h3 className="font-headline text-headline-md font-medium text-ivory">
              {active.title}
            </h3>
            <p className="font-body text-body-sm leading-relaxed text-soft-gray/90">
              {active.body}
            </p>
            <div className="flex flex-wrap gap-2">
              {active.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/15 bg-white/10 px-3 py-1 font-mono text-mono-sm text-ivory"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="border-t border-white/10 pt-3">
              <a
                href="#contacto"
                className={cn(
                  "inline-flex items-center gap-2 font-label text-label-md font-bold text-ivory transition-colors hover:text-dark-secondary",
                  focusRing,
                )}
              >
                <span>Consultar por {active.title.toLowerCase()}</span>
                <Icon name="arrow_forward" className="text-[16px]" />
              </a>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
          {capabilities.map((item) => {
            const isSelected = item.id === active.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                aria-pressed={isSelected}
                className={cn(
                  "flex flex-col gap-2.5 rounded-xl border p-5 text-left transition-all duration-state-change",
                  focusRing,
                  isSelected
                    ? "border-deep-violet bg-[#282834] shadow-lg ring-1 ring-deep-violet/60"
                    : "border-white/10 bg-[#17171D] hover:border-white/25 hover:bg-[#24242D]",
                )}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <Icon
                    name={item.icon}
                    className={cn(
                      "text-title-lg",
                      item.tone === "blue" ? "text-electric-blue" : "text-dark-secondary",
                    )}
                  />
                  <span className="font-mono text-mono-sm text-subtle-silver/80">
                    {item.index}
                  </span>
                </div>
                <h3 className="font-title text-title-md font-bold text-ivory">
                  {item.title}
                </h3>
                <p className="line-clamp-3 font-body text-body-sm text-soft-gray/80">
                  {item.body}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
