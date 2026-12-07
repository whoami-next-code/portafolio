import { Icon } from "@/components/Icon";
import { projects } from "@/lib/content";
import { focusRing, panel } from "@/lib/styles";
import { cn } from "@/lib/utils";

const card =
  "group rounded-2xl border border-light-outline-variant/60 bg-light-surface-container-low transition-transform duration-state-change ease-state-change hover:-translate-y-1";

function Eyebrow({ tone, children }: { tone: string; children: string }) {
  return (
    <span
      className={cn(
        "font-mono text-mono-md font-medium",
        tone === "blue" ? "text-light-tertiary" : "text-light-secondary",
      )}
    >
      {children}
    </span>
  );
}

export function Portfolio() {
  const lead = projects.find((project) => project.variant === "lead");
  const wide = projects.find((project) => project.variant === "wide");
  const compact = projects.find((project) => project.variant === "compact");
  const system = projects.find((project) => project.variant === "system");

  if (!lead || !wide || !compact || !system) return null;

  return (
    <section
      id="proyectos"
      className={`${panel} flex flex-col gap-10 bg-light-surface-container-lowest/90 p-6 md:p-12 lg:p-14`}
    >
      <div className="flex flex-col justify-between gap-6 border-b border-light-outline-variant/50 pb-8 md:flex-row md:items-end">
        <div className="flex max-w-2xl flex-col gap-3">
          <span className="font-mono text-mono-md font-medium text-light-secondary uppercase">
            Portafolio Seleccionado
          </span>
          <h2 className="text-balance font-display text-display-md-mobile font-semibold text-light-on-surface md:text-display-md">
            Proyectos construidos con precisión.
          </h2>
        </div>
        <p className="max-w-md text-pretty font-body text-body-md text-light-on-surface-variant">
          Casos de estudio que combinan arquitectura de sistemas, comercio digital
          e identidad contemporánea.
        </p>
      </div>

      <a
        href="#contacto"
        className={cn(
          card,
          "grid grid-cols-1 items-center gap-8 p-6 md:p-8 lg:grid-cols-12",
          focusRing,
        )}
      >
        <div className="overflow-hidden rounded-xl border border-light-outline-variant/40 bg-light-surface-container lg:col-span-7">
          <img
            src={lead.image}
            alt={lead.alt}
            className="aspect-[16/10] w-full object-cover transition-transform duration-surface-enter ease-surface-enter group-hover:scale-[1.02]"
          />
        </div>
        <div className="flex flex-col justify-between gap-6 lg:col-span-5">
          <div className="flex flex-col gap-3">
            <Eyebrow tone={lead.tone}>{lead.eyebrow}</Eyebrow>
            <h3 className="font-headline text-headline-lg-mobile font-medium text-light-on-surface md:text-headline-lg">
              {lead.title}
            </h3>
            <p className="text-pretty font-body text-body-lg text-light-on-surface-variant">
              {lead.body}
            </p>
          </div>
          <div className="flex items-center justify-between border-t border-light-outline-variant/50 pt-4">
            <span className="font-label text-label-lg font-bold text-light-on-surface">
              {lead.cta}
            </span>
            <Icon
              name="north_east"
              className="text-title-lg text-light-on-surface-variant transition-colors duration-state-change group-hover:text-light-secondary"
            />
          </div>
        </div>
      </a>

      <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
        <a
          href="#contacto"
          className={cn(card, "flex h-full flex-col justify-between gap-6 p-6 lg:col-span-7", focusRing)}
        >
          <div className="overflow-hidden rounded-xl bg-light-surface-container">
            <img
              src={wide.image}
              alt={wide.alt}
              className="aspect-[16/10] w-full object-cover transition-transform duration-surface-enter ease-surface-enter group-hover:scale-[1.02]"
            />
          </div>
          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-col gap-1.5">
              <Eyebrow tone={wide.tone}>{wide.eyebrow}</Eyebrow>
              <h3 className="font-headline text-headline-md font-medium text-light-on-surface">
                {wide.title}
              </h3>
              <p className="text-pretty font-body text-body-md text-light-on-surface-variant">
                {wide.body}
              </p>
            </div>
            <Icon
              name="north_east"
              className="shrink-0 text-title-lg text-light-on-surface-variant transition-colors duration-state-change group-hover:text-light-secondary"
            />
          </div>
        </a>

        <a
          href="#contacto"
          className={cn(
            "group flex h-full flex-col justify-between gap-6 rounded-2xl border border-light-outline-variant/70 bg-light-surface p-6 transition-transform duration-state-change ease-state-change hover:-translate-y-1 lg:col-span-5",
            focusRing,
          )}
        >
          <div className="overflow-hidden rounded-xl bg-light-surface-container">
            <img
              src={compact.image}
              alt={compact.alt}
              className="aspect-[4/3] w-full object-cover transition-transform duration-surface-enter ease-surface-enter group-hover:scale-[1.02]"
            />
          </div>
          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-col gap-1.5">
              <Eyebrow tone={compact.tone}>{compact.eyebrow}</Eyebrow>
              <h3 className="font-headline text-headline-md font-medium text-light-on-surface">
                {compact.title}
              </h3>
              <p className="text-balance font-body text-body-md text-light-on-surface-variant">
                {compact.body}
              </p>
            </div>
            <Icon
              name="north_east"
              className="shrink-0 text-title-lg text-light-on-surface-variant transition-colors duration-state-change group-hover:text-light-secondary"
            />
          </div>
        </a>
      </div>

      <a
        href="#contacto"
        className={cn(
          card,
          "grid grid-cols-1 items-center gap-8 p-6 md:p-8 lg:grid-cols-12",
          focusRing,
        )}
      >
        <div className="order-2 flex flex-col justify-between gap-6 lg:order-1 lg:col-span-5">
          <div className="flex flex-col gap-3">
            <Eyebrow tone={system.tone}>{system.eyebrow}</Eyebrow>
            <h3 className="font-headline text-headline-lg-mobile font-medium text-light-on-surface md:text-headline-lg">
              {system.title}
            </h3>
            <p className="text-pretty font-body text-body-lg text-light-on-surface-variant">
              {system.body}
            </p>
          </div>
          <div className="flex items-center justify-between border-t border-light-outline-variant/50 pt-4">
            <span className="font-label text-label-lg font-bold text-light-on-surface">
              {system.cta}
            </span>
            <Icon
              name="north_east"
              className="text-title-lg text-light-on-surface-variant transition-colors duration-state-change group-hover:text-light-secondary"
            />
          </div>
        </div>
        <div className="order-1 overflow-hidden rounded-xl border border-light-outline-variant/40 bg-light-surface-container lg:order-2 lg:col-span-7">
          <img
            src={system.image}
            alt={system.alt}
            className="aspect-[16/10] w-full object-cover transition-transform duration-surface-enter ease-surface-enter group-hover:scale-[1.02]"
          />
        </div>
      </a>
    </section>
  );
}
