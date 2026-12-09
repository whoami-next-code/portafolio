"use client";

import { useState } from "react";
import { Icon } from "@/components/Icon";
import { phases, reasons } from "@/lib/content";
import { eyebrowMono, focusRing, glassPanel } from "@/lib/styles";
import { cn } from "@/lib/utils";

export function Process() {
  const [activePhase, setActivePhase] = useState(0);
  const progressPercent = ((activePhase + 1) / phases.length) * 100;

  return (
    <section className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
      <div
        className={cn(
          glassPanel,
          "flex flex-col justify-between gap-8 bg-ivory/92 p-6 md:p-10 lg:col-span-7",
        )}
      >
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-4">
            <span className={eyebrowMono}>Metodología</span>
            <span className="font-mono text-mono-sm text-light-on-surface-variant">
              0{activePhase + 1} / 0{phases.length}
            </span>
          </div>
          <h2 className="font-headline text-headline-lg-mobile font-medium text-graphite md:text-headline-lg">
            Proceso de desarrollo claro y estructurado.
          </h2>
          {/* Interactive step progress bar */}
          <div className="mt-1 h-1 w-full overflow-hidden rounded-full bg-soft-gray">
            <div
              className="h-full rounded-full bg-deep-violet transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {phases.map((phase, idx) => {
            const active = activePhase === idx;
            return (
              <button
                key={phase.index}
                type="button"
                onClick={() => setActivePhase(idx)}
                aria-pressed={active}
                className={cn(
                  "flex flex-col gap-2 rounded-xl border p-4 text-left transition-all duration-state-change",
                  focusRing,
                  active
                    ? "border-deep-violet/60 bg-white shadow-md"
                    : "border-light-outline-variant/60 bg-white/55 hover:bg-white/85",
                )}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span
                    className={cn(
                      "font-mono text-mono-md font-medium",
                      phase.tone === "blue" ? "text-electric-blue" : "text-deep-violet",
                    )}
                  >
                    {phase.index}
                  </span>
                  <span
                    className={cn(
                      "h-2 w-2 rounded-full transition-colors",
                      active ? "bg-deep-violet" : "bg-light-outline-variant",
                    )}
                  />
                </div>
                <h3 className="font-title text-title-md font-bold text-graphite">
                  {phase.title}
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {phase.body}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col justify-between gap-6 rounded-2xl border border-dark-outline-variant/40 bg-graphite p-6 text-ivory shadow-[0_24px_64px_-12px_rgba(32,32,39,0.2)] md:p-10 lg:col-span-5">
        <div className="flex flex-col gap-2">
          <span className="font-mono text-mono-md font-medium text-dark-secondary uppercase">
            Por qué WhoAmI
          </span>
          <h2 className="font-headline text-headline-lg-mobile font-medium text-ivory md:text-headline-lg">
            Diseño y código bajo un mismo techo.
          </h2>
        </div>

        <ul className="flex flex-col gap-5">
          {reasons.map((reason) => (
            <li
              key={reason.title}
              className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-4"
            >
              <Icon
                name="check_circle"
                className={cn(
                  "mt-0.5 text-title-md",
                  reason.iconTone === "blue" ? "text-electric-blue" : "text-dark-secondary",
                )}
              />
              <div className="flex flex-col gap-1">
                <span className="font-title text-title-md font-bold text-ivory">
                  {reason.title}
                </span>
                <span className="font-body text-body-sm text-soft-gray/85">
                  {reason.body}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
