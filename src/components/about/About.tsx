import { Icon } from "@/components/Icon";
import { about } from "@/lib/content";
import { chipArchitectural, eyebrowMono, glassPanel } from "@/lib/styles";
import { cn } from "@/lib/utils";

const chipTone = {
  violet: "text-violet-soft",
  blue: "text-violet-soft",
  ink: "text-cream",
} as const;

export function About() {
  return (
    <section
      id="nosotros"
      className={cn(glassPanel, "relative overflow-hidden p-5 sm:p-6 md:p-12 lg:p-14")}
    >
      <div
        className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-deep-violet/25 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col gap-3 lg:col-span-5">
          <span className={eyebrowMono}>{about.eyebrow}</span>
          <h2 className="text-balance font-display text-display-md-mobile font-semibold text-ivory md:text-[42px] md:leading-[48px]">
            {about.title}
          </h2>
        </div>

        <div className="flex flex-col justify-between gap-7 lg:col-span-7">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <p className="text-pretty font-body text-body-lg leading-relaxed text-cream">
              {about.lead}
            </p>
            <p className="text-pretty font-body text-body-md leading-relaxed text-mist">
              {about.body}
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 border-t border-violet-soft/20 pt-5">
            {about.chips.map((chip) => (
              <span
                key={chip.label}
                className={cn(
                  chipArchitectural,
                  "transition-transform duration-state-change hover:-translate-y-0.5 hover:border-violet-soft",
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
