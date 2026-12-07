import { Icon } from "@/components/Icon";
import { phases, reasons } from "@/lib/content";
import { panel } from "@/lib/styles";
import { cn } from "@/lib/utils";

export function Process() {
  return (
    <section className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
      <div
        className={`${panel} flex flex-col justify-between gap-8 bg-light-surface/90 p-6 md:p-10 lg:col-span-7`}
      >
        <div className="flex flex-col gap-2">
          <span className="font-mono text-mono-md font-medium text-light-secondary uppercase">
            Metodología
          </span>
          <h2 className="font-headline text-headline-lg-mobile font-medium text-light-on-surface md:text-headline-lg">
            Proceso de desarrollo claro y estructurado.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {phases.map((phase) => (
            <div
              key={phase.index}
              className="flex flex-col gap-2 border-t border-light-outline-variant/60 pt-4"
            >
              <span
                className={cn(
                  "font-mono text-mono-md font-medium",
                  phase.tone === "blue" ? "text-light-tertiary" : "text-light-secondary",
                )}
              >
                {phase.index}
              </span>
              <h3 className="font-title text-title-md font-bold text-light-on-surface">
                {phase.title}
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                {phase.body}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col justify-between gap-6 rounded-2xl border border-light-outline-variant/60 bg-light-surface-container-low p-6 md:p-10 lg:col-span-5">
        <div className="flex flex-col gap-2">
          <span className="font-mono text-mono-md font-medium text-light-secondary uppercase">
            Por qué WhoAmI
          </span>
          <h2 className="font-headline text-headline-lg-mobile font-medium text-light-on-surface md:text-headline-lg">
            Diseño y código bajo un mismo techo.
          </h2>
        </div>

        <ul className="flex flex-col gap-5">
          {reasons.map((reason) => (
            <li key={reason.title} className="flex items-start gap-3">
              <Icon
                name="check_circle"
                className={cn(
                  "mt-0.5 text-title-md",
                  reason.iconTone === "blue" ? "text-light-tertiary" : "text-light-secondary",
                )}
              />
              <div className="flex flex-col gap-0.5">
                <span className="font-title text-title-md font-bold text-light-on-surface">
                  {reason.title}
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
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
