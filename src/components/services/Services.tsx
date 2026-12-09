import { Icon } from "@/components/Icon";
import { serviceColumns } from "@/lib/content";
import { eyebrowMono, focusRing, glassPanel } from "@/lib/styles";
import { cn } from "@/lib/utils";

export function Services() {
  return (
    <section
      id="servicios"
      className={cn(
        glassPanel,
        "flex flex-col gap-10 bg-ivory/92 p-6 md:p-12 lg:p-14",
      )}
    >
      <div className="flex flex-col justify-between gap-6 border-b border-light-outline-variant/50 pb-8 md:flex-row md:items-end">
        <div className="flex max-w-2xl flex-col gap-3">
          <span className={eyebrowMono}>Servicios Especializados</span>
          <h2 className="text-balance font-display text-display-md-mobile font-semibold text-graphite md:text-display-md">
            Soluciones diseñadas para operar y diferenciar.
          </h2>
        </div>
        <a
          href="#contacto"
          className={cn(
            "inline-flex items-center gap-2 rounded-full border border-light-outline-variant/70 bg-white/85 px-4 py-2 font-label text-label-lg font-bold text-graphite transition-all duration-state-change hover:-translate-y-0.5 hover:border-deep-violet hover:text-deep-violet",
            focusRing,
          )}
        >
          <span>Consultar portafolio completo</span>
          <Icon name="arrow_forward" className="text-title-md" />
        </a>
      </div>

      <div className="group grid grid-cols-1 items-center gap-8 rounded-2xl border border-white/80 bg-white/90 p-6 shadow-sm transition-all duration-surface-enter hover:shadow-lg md:p-10 lg:grid-cols-12">
        <div className="flex flex-col gap-4 lg:col-span-5">
          <span className="font-mono text-mono-md font-medium text-deep-violet">
            01 / WEB & EXPERIENCIAS
          </span>
          <h3 className="text-balance font-headline text-headline-lg-mobile font-medium text-graphite md:text-headline-lg">
            Diseño y Desarrollo Web
          </h3>
          <p className="text-pretty font-body text-body-md text-light-on-surface-variant">
            Sitios corporativos, landing pages de conversión y experiencias web a
            medida con arquitectura SEO técnica, rendimiento optimizado y diseño
            adaptable.
          </p>
          <div className="flex flex-wrap gap-2 pt-2">
            {["UX/UI Editorial", "Next.js & React", "Responsive"].map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-light-outline-variant/60 bg-ivory px-3 py-1 font-label text-label-md font-bold text-graphite"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="relative rounded-xl border border-light-outline-variant/70 bg-soft-gray/70 p-4 transition-transform duration-surface-enter group-hover:-translate-y-0.5 md:p-6">
            <div className="overflow-hidden rounded-lg border border-light-outline-variant/70 bg-white shadow-md">
              <div className="flex items-center justify-between border-b border-light-outline-variant/50 bg-ivory px-4 py-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-light-outline-variant" />
                  <span className="h-2.5 w-2.5 rounded-full bg-light-outline-variant" />
                  <span className="h-2.5 w-2.5 rounded-full bg-light-outline-variant" />
                </div>
                <span className="font-mono text-mono-sm font-medium text-light-on-surface-variant">
                  whoami.studio/plataforma
                </span>
                <span className="font-mono text-mono-sm font-medium text-electric-blue">
                  HTTPS
                </span>
              </div>
              <div className="grid grid-cols-1 items-center gap-4 p-5 sm:grid-cols-12">
                <div className="flex flex-col gap-2.5 sm:col-span-7">
                  <span className="font-mono text-mono-sm font-medium text-deep-violet">
                    EXPERIENCIA CORPORATIVA
                  </span>
                  <span className="font-headline text-title-lg font-medium text-graphite">
                    Arquitectura web centrada en conversión y marca.
                  </span>
                  <div className="flex items-center gap-2 pt-1">
                    <span className="rounded-full bg-graphite px-3 py-1 font-label text-label-md font-bold text-ivory">
                      Explorar
                    </span>
                    <span className="rounded-full border border-light-outline-variant bg-ivory px-3 py-1 font-label text-label-md font-bold text-graphite">
                      Contacto
                    </span>
                  </div>
                </div>
                <div className="flex flex-col gap-2 rounded-lg border border-light-outline-variant/50 bg-ivory p-3 sm:col-span-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-label text-label-md font-bold text-graphite">
                      Core Vitals
                    </span>
                    <span className="font-mono text-mono-sm font-medium text-electric-blue">
                      100/100
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-soft-gray">
                    <div className="h-full w-11/12 rounded-full bg-deep-violet" />
                  </div>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    SEO & Accesibilidad
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="group grid grid-cols-1 items-center gap-8 rounded-2xl bg-graphite p-6 text-ivory shadow-[0_24px_64px_-12px_rgba(32,32,39,0.22)] md:p-10 lg:grid-cols-12">
        <div className="order-2 lg:order-1 lg:col-span-7">
          <div className="flex flex-col gap-4 rounded-xl border border-white/10 bg-[#17171D] p-5 shadow-lg transition-transform duration-surface-enter group-hover:-translate-y-0.5">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <Icon name="space_dashboard" className="text-title-md text-dark-secondary" />
                <span className="font-label text-label-lg font-bold text-ivory">
                  Panel Operativo — Gestión & Inventario
                </span>
              </div>
              <span className="font-mono text-mono-sm font-medium text-subtle-silver">
                ERP v3.4
              </span>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                ["COTIZACIONES", "48 Activas"],
                ["INVENTARIO", "Sincronizado"],
                ["DESPACHOS", "En ruta"],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex flex-col gap-1 rounded-lg border border-white/10 bg-graphite p-3"
                >
                  <span className="font-mono text-mono-sm font-medium text-subtle-silver">
                    {label}
                  </span>
                  <span className="font-title text-title-lg font-bold text-ivory tabular-nums">
                    {value}
                  </span>
                </div>
              ))}
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between rounded-lg border border-white/10 bg-graphite/70 px-3.5 py-2.5">
                <span className="font-body text-body-sm text-ivory">
                  Orden #4092 — Almacén Central
                </span>
                <span className="font-mono text-mono-sm font-medium text-dark-secondary">
                  APROBADA
                </span>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-white/10 bg-graphite/70 px-3.5 py-2.5">
                <span className="font-body text-body-sm text-ivory">
                  Flujo CRM — Seguimiento B2B
                </span>
                <span className="font-mono text-mono-sm font-medium text-subtle-silver">
                  AUTOMATIZADO
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="order-1 flex flex-col gap-4 lg:order-2 lg:col-span-5">
          <span className="font-mono text-mono-md font-medium text-dark-secondary">
            02 / SISTEMAS & SOFTWARE A MEDIDA
          </span>
          <h3 className="text-balance font-headline text-headline-lg-mobile font-medium text-ivory md:text-headline-lg">
            Sistemas Empresariales
          </h3>
          <p className="text-pretty font-body text-body-md text-soft-gray/90">
            Dashboards administrativos, control de inventarios, ventas, cotizaciones,
            CRM y logística integrados en plataformas hechas exactamente para tu
            operación.
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            {["ERP & Inventarios", "Automatización"].map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-label text-label-md font-bold text-ivory"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 pt-2 md:grid-cols-3">
        {serviceColumns.map((item) => (
          <div
            key={item.title}
            className="flex flex-col justify-between gap-4 rounded-2xl border border-light-outline-variant/60 bg-white/65 p-6 transition-all duration-state-change hover:-translate-y-0.5 hover:bg-white hover:shadow-md"
          >
            <div className="flex flex-col gap-2.5">
              <div className="flex items-center justify-between">
                <span
                  className={cn(
                    "font-mono text-mono-md font-medium",
                    item.tone === "blue" ? "text-electric-blue" : "text-deep-violet",
                  )}
                >
                  {item.index}
                </span>
                <Icon name={item.icon} className="text-title-md text-graphite" />
              </div>
              <h3 className="font-headline text-headline-md font-medium text-graphite">
                {item.title}
              </h3>
              <p className="text-pretty font-body text-body-md text-light-on-surface-variant">
                {item.body}
              </p>
            </div>
            <span className="border-t border-light-outline-variant/40 pt-3 font-label text-label-md font-bold text-graphite">
              {item.meta}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
