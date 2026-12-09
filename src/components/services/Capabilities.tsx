import { Icon } from "@/components/Icon";
import { capabilities } from "@/lib/content";
import { cn } from "@/lib/utils";

export function Capabilities() {
  return (
    <section
      id="capacidades"
      className="rounded-2xl bg-light-primary-container p-6 text-light-on-primary-container md:p-12"
    >
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col gap-4 lg:col-span-5">
          <span className="font-mono text-mono-md font-medium text-subtle-silver uppercase">
            Capacidades Técnicas
          </span>
          <h2 className="text-balance font-display text-display-md-mobile font-semibold text-light-on-primary md:text-display-md">
            Arquitectura preparada para escalar.
          </h2>
          <p className="text-pretty font-body text-body-md text-light-on-primary-container">
            Combinamos estándares modernos de ingeniería frontend, backend e
            infraestructura cloud para garantizar velocidad, mantenibilidad y
            seguridad.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
          {capabilities.map((item) => (
            <div
              key={item.title}
              className="flex flex-col gap-2 rounded-xl border border-dark-outline-variant/50 bg-dark-surface p-6"
            >
              <Icon
                name={item.icon}
                className={cn(
                  "text-title-lg",
                  item.tone === "blue" ? "text-electric-blue" : "text-dark-secondary",
                )}
              />
              <h3 className="font-title text-title-md font-bold text-light-on-primary">
                {item.title}
              </h3>
              <p className="font-body text-body-sm text-light-on-primary-container">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
