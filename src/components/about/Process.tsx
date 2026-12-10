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
          "flex flex-col justify-between gap-8 p-5 sm:p-6 md:p-10 lg:col-span-7",
        )}
      >
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-4">
            <span className={eyebrowMono}>Metodología</span>
            <span className="font-mono text-mono-sm text-mist">
              0{activePhase + 1} / 0{phases.length}
            </span>
          </div>
          <h2 className="font-headline text-headline-lg-mobile font-medium text-ivory md:text-headline-lg">
            Proceso de desarrollo claro y estructurado.
          </h2>
          <div className="mt-1 h-1 w-full overflow-hidden rounded-full bg-violet-soft/15">
            <div
              className="h-full rounded-full bg-violet-soft transition-all duration-300"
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
                    ? "border-violet-soft bg-deep-violet/20 shadow-[0_0_24px_-8px_rgba(85,65,165,0.45)]"
                    : "border-violet-soft/20 bg-night/40 hover:border-violet-soft/40",
                )}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span className="font-mono text-mono-md font-medium text-violet-soft">
                    {phase.index}
                  </span>
                  <span
                    className={cn(
                      "h-2 w-2 rounded-full transition-colors",
                      active ? "bg-violet-soft" : "bg-cream/35",
                    )}
                  />
                </div>
                <h3 className="font-title text-title-md font-bold text-ivory">
                  {phase.title}
                </h3>
                <p className="font-body text-body-sm text-mist">{phase.body}</p>
              </button>
            );
          })}
        </div>
      </div>

      <div
        className={cn(
          glassPanel,
          "flex flex-col justify-between gap-6 p-5 sm:p-6 md:p-10 lg:col-span-5",
        )}
      >
        <div className="flex flex-col gap-2">
          <span className={eyebrowMono}>Por qué WhoAmI</span>
          <h2 className="font-headline text-headline-lg-mobile font-medium text-ivory md:text-headline-lg">
            Diseño y código bajo un mismo techo.
          </h2>
        </div>

        <ul className="flex flex-col gap-4">
          {reasons.map((reason) => (
            <li
              key={reason.title}
              className="flex items-start gap-3 rounded-xl border border-violet-soft/20 bg-night/35 p-4"
            >
              <Icon
                name="check_circle"
                className={cn(
                  "mt-0.5 text-title-md",
                  reason.iconTone === "blue"
                    ? "text-electric-blue"
                    : "text-violet-soft",
                )}
              />
              <div className="flex flex-col gap-1">
                <span className="font-title text-title-md font-bold text-ivory">
                  {reason.title}
                </span>
                <span className="font-body text-body-sm text-mist">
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
