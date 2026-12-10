import Link from "next/link";
import { Icon } from "@/components/Icon";
import { serviceColumns, whatsappForService } from "@/lib/content";
import { eyebrowMono, focusRing, glassPanel } from "@/lib/styles";
import { cn } from "@/lib/utils";

export function Services() {
  return (
    <section
      id="servicios"
      className={cn(
        glassPanel,
        "flex flex-col gap-8 p-5 sm:gap-10 sm:p-6 md:p-12 lg:p-14",
      )}
    >
      <div className="flex flex-col justify-between gap-6 border-b border-violet-soft/20 pb-8 md:flex-row md:items-end">
        <div className="flex max-w-2xl flex-col gap-3">
          <span className={eyebrowMono}>Servicios para tu negocio</span>
          <h2 className="text-balance font-display text-display-md-mobile font-semibold text-ivory md:text-display-md">
            Crear página web, vender online y operar con sistemas claros.
          </h2>
          <p className="text-pretty font-body text-body-md text-mist">
            Servicios pensados para quien busca presencia digital profesional y
            resultados: consultas, ventas y operación ordenada.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/servicios"
            className={cn(
              "inline-flex items-center gap-2 rounded-full border border-violet-soft/40 px-4 py-2 font-label text-label-lg font-bold text-cream transition-all duration-state-change hover:-translate-y-0.5 hover:bg-deep-violet hover:text-ivory",
              focusRing,
            )}
          >
            <span>Ver todos los servicios</span>
            <Icon name="arrow_forward" className="text-title-md" />
          </Link>
          <a
            href={whatsappForService("crear una página web o un sistema digital")}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 font-label text-label-lg font-bold text-paper transition-all duration-state-change hover:-translate-y-0.5",
              focusRing,
            )}
          >
            <span>Cotizar</span>
          </a>
        </div>
      </div>

      <div className="group grid grid-cols-1 items-center gap-8 rounded-2xl border border-violet-soft/25 bg-night/50 p-6 shadow-sm transition-all duration-surface-enter hover:border-violet-soft/50 md:p-10 lg:grid-cols-12">
        <div className="flex flex-col gap-4 lg:col-span-5">
          <span className="font-mono text-mono-md font-medium text-violet-soft">
            01 / WEB & EXPERIENCIAS
          </span>
          <h3 className="text-balance font-headline text-headline-lg-mobile font-medium text-ivory md:text-headline-lg">
            Crear página web profesional
          </h3>
          <p className="text-pretty font-body text-body-md text-mist">
            Sitios corporativos, landing pages de conversión y páginas web a
            medida con SEO técnico, buen rendimiento en celular y botones claros
            para que te escriban o compren.
          </p>
          <div className="flex flex-wrap gap-2 pt-2">
            {["UX/UI Editorial", "Next.js & React", "Responsive"].map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-violet-soft/30 bg-deep-violet/15 px-3 py-1 font-label text-label-md font-bold text-violet-soft"
              >
                {tag}
              </span>
            ))}
          </div>
          <Link
            href="/servicios/diseno-web"
            className={cn("w-fit font-label text-label-md font-bold text-cream hover:text-violet-soft", focusRing)}
          >
            Ver diseño web
          </Link>
        </div>

        <div className="lg:col-span-7">
          <div className="relative rounded-xl border border-light-outline-variant/70 bg-soft-gray/70 p-4 transition-transform duration-surface-enter group-hover:-translate-y-0.5 md:p-6">
            <div className="overflow-hidden rounded-lg border border-light-outline-variant/70 bg-white shadow-md">
              <div className="flex items-center justify-between border-b border-light-outline-variant/50 bg-paper px-4 py-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-light-outline-variant" />
                  <span className="h-2.5 w-2.5 rounded-full bg-light-outline-variant" />
                  <span className="h-2.5 w-2.5 rounded-full bg-light-outline-variant" />
                </div>
                <span className="font-mono text-mono-sm font-medium text-mist">
                  Ejemplo de página
                </span>
                <span className="font-mono text-mono-sm font-medium text-electric-blue">
                  HTTPS
                </span>
              </div>
              <div className="grid grid-cols-1 items-center gap-4 bg-paper p-5 sm:grid-cols-12">
                <div className="flex flex-col gap-2.5 sm:col-span-7">
                  <span className="font-mono text-mono-sm font-medium text-deep-violet">
                    EXPERIENCIA CORPORATIVA
                  </span>
                  <span className="font-headline text-title-lg font-medium text-ink">
                    Arquitectura web centrada en conversión y marca.
                  </span>
                  <div className="flex items-center gap-2 pt-1">
                    <span className="rounded-full bg-ink px-3 py-1 font-label text-label-md font-bold text-paper">
                      Explorar
                    </span>
                    <span className="rounded-full border border-light-outline-variant bg-paper px-3 py-1 font-label text-label-md font-bold text-ink">
                      Contacto
                    </span>
                  </div>
                </div>
                <div className="flex flex-col gap-2 rounded-lg border border-light-outline-variant/50 bg-soft-gray p-3 sm:col-span-5">
                  <span className="font-label text-label-md font-bold text-ink">
                    Qué cuidamos
                  </span>
                  <ul className="flex flex-col gap-1 font-body text-body-sm text-mist">
                    <li>Rendimiento</li>
                    <li>SEO técnico</li>
                    <li>Accesibilidad</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="group grid grid-cols-1 items-center gap-8 rounded-2xl border border-violet-soft/25 bg-night/50 p-6 shadow-sm transition-all duration-surface-enter hover:border-violet-soft/50 md:p-10 lg:grid-cols-12">
        <div className="order-2 lg:order-1 lg:col-span-7">
          <div className="relative rounded-xl border border-light-outline-variant/70 bg-soft-gray/70 p-4 transition-transform duration-surface-enter group-hover:-translate-y-0.5 md:p-5">
            <div className="flex flex-col gap-4 rounded-lg border border-light-outline-variant/70 bg-paper p-5 shadow-md">
              <div className="flex items-center justify-between border-b border-light-outline-variant/60 pb-3">
                <div className="flex items-center gap-2">
                  <Icon
                    name="space_dashboard"
                    className="text-title-md text-deep-violet"
                  />
                  <span className="font-label text-label-lg font-bold text-ink">
                    Panel Operativo — Gestión & Inventario
                  </span>
                </div>
                <span className="font-mono text-mono-sm font-medium text-mist">
                  Ejemplo
                </span>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {["Cotizaciones", "Inventario", "Despachos"].map((label) => (
                  <div
                    key={label}
                    className="flex flex-col gap-1 rounded-lg border border-light-outline-variant/60 bg-soft-gray p-3"
                  >
                    <span className="font-title text-title-md font-bold text-ink">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
              <p className="font-body text-body-sm text-mist">
                Cotizaciones, inventario y despachos en el mismo panel.
              </p>
            </div>
          </div>
        </div>

        <div className="order-1 flex flex-col gap-4 lg:order-2 lg:col-span-5">
          <span className="font-mono text-mono-md font-medium text-violet-soft">
            02 / SISTEMAS & SOFTWARE A MEDIDA
          </span>
          <h3 className="text-balance font-headline text-headline-lg-mobile font-medium text-ivory md:text-headline-lg">
            Sistemas Empresariales
          </h3>
          <p className="text-pretty font-body text-body-md text-mist">
            Dashboards administrativos, control de inventarios, ventas, cotizaciones,
            CRM y logística integrados en plataformas hechas exactamente para tu
            operación.
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            {["ERP & Inventarios", "Automatización"].map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-violet-soft/30 bg-deep-violet/15 px-3 py-1 font-label text-label-md font-bold text-violet-soft"
              >
                {tag}
              </span>
            ))}
          </div>
          <Link
            href="/servicios/sistemas-empresariales"
            className={cn("w-fit font-label text-label-md font-bold text-cream hover:text-violet-soft", focusRing)}
          >
            Ver sistemas empresariales
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 pt-2 md:grid-cols-3">
        {serviceColumns.map((item) => (
          <div
            key={item.title}
            className="flex flex-col justify-between gap-4 rounded-2xl border border-violet-soft/20 bg-night/40 p-6 transition-all duration-state-change hover:-translate-y-0.5 hover:border-violet-soft/50"
          >
            <div className="flex flex-col gap-2.5">
              <div className="flex items-center justify-between">
                <span
                  className={cn(
                    "font-mono text-mono-md font-medium",
                    "text-violet-soft",
                  )}
                >
                  {item.index}
                </span>
                <Icon name={item.icon} className="text-title-md text-violet-soft" />
              </div>
              <h3 className="font-headline text-headline-md font-medium text-ivory">
                {item.title}
              </h3>
              <p className="text-pretty font-body text-body-md text-mist">
                {item.body}
              </p>
            </div>
            <Link
              href={item.href}
              className="border-t border-violet-soft/20 pt-3 font-label text-label-md font-bold text-cream hover:text-violet-soft"
            >
              {item.meta}
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
