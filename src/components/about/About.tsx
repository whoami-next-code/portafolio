import { Icon } from "@/components/Icon";
import { about } from "@/lib/content";
import { panel } from "@/lib/styles";
import { cn } from "@/lib/utils";

const chipTone = {
  violet: "text-light-secondary",
  blue: "text-electric-blue",
  ink: "text-light-on-surface",
} as const;

export function About() {
  return (
    <section
      id="nosotros"
      className={`${panel} bg-light-surface-container-lowest/85 p-6 md:p-12`}
    >
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col gap-3 lg:col-span-4">
          <span className="font-mono text-mono-md font-medium text-light-secondary uppercase">
            {about.eyebrow}
          </span>
          <h2 className="text-balance font-headline text-headline-lg-mobile font-medium text-light-on-surface md:text-headline-lg">
            {about.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:col-span-8">
          <p className="text-pretty font-body text-body-lg text-light-on-surface-variant">
            {about.lead}
          </p>
          <div className="flex flex-col gap-5">
            <p className="text-pretty font-body text-body-md text-light-on-surface-variant">
              {about.body}
            </p>
            <div className="flex flex-wrap gap-2">
              {about.chips.map((chip) => (
                <span
                  key={chip.label}
                  className="inline-flex items-center gap-1.5 rounded-full border border-light-outline-variant/70 bg-light-surface-container-low px-3.5 py-1.5 text-light-on-surface"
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
      </div>
    </section>
  );
}
