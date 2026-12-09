import { Icon } from "@/components/Icon";
import { about } from "@/lib/content";
import { chipArchitectural, eyebrowMono, glassPanel } from "@/lib/styles";
import { cn } from "@/lib/utils";

const chipTone = {
  violet: "text-deep-violet",
  blue: "text-electric-blue",
  ink: "text-graphite",
} as const;

export function About() {
  return (
    <section
      id="nosotros"
      className={cn(glassPanel, "relative overflow-hidden bg-ivory/90 p-6 md:p-12 lg:p-14")}
    >
      <div
        className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-deep-violet/6 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col gap-3 lg:col-span-5">
          <span className={eyebrowMono}>{about.eyebrow}</span>
          <h2 className="text-balance font-display text-display-md-mobile font-semibold text-graphite md:text-[42px] md:leading-[48px]">
            {about.title}
          </h2>

          {/* Architectural 40 / 35 / 25 identity bar */}
          <div className="mt-4 flex flex-col gap-2 rounded-xl border border-light-outline-variant/60 bg-white/75 p-4 backdrop-blur-sm">
            <div className="flex items-center justify-between font-mono text-mono-sm text-light-on-surface-variant">
              <span>ADN DEL ESTUDIO</span>
              <span>40 · 35 · 25</span>
            </div>
            <div className="flex h-2 w-full overflow-hidden rounded-full bg-soft-gray">
              <div className="h-full w-[40%] bg-deep-violet" />
              <div className="h-full w-[35%] bg-electric-blue" />
              <div className="h-full w-[25%] bg-graphite" />
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-7 lg:col-span-7">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <p className="text-pretty font-body text-body-lg leading-relaxed text-graphite">
              {about.lead}
            </p>
            <p className="text-pretty font-body text-body-md leading-relaxed text-light-on-surface-variant">
              {about.body}
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 border-t border-light-outline-variant/50 pt-5">
            {about.chips.map((chip) => (
              <span
                key={chip.label}
                className={cn(
                  chipArchitectural,
                  "bg-white/90 transition-transform duration-state-change hover:-translate-y-0.5",
                )}
              >
                <Icon
                  name={chip.icon}
                  className={cn("text-label-lg", chipTone[chip.tone])}
                />
                <span className="font-label text-label-md font-bold">{chip.label}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
