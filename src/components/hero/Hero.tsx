import { Icon } from "@/components/Icon";
import { btnPrimary, btnSecondary, panel } from "@/lib/styles";

export function Hero() {
  return (
    <section
      id="inicio"
      className={`${panel} relative overflow-hidden bg-light-surface/90 p-6 shadow-sm md:p-12 lg:p-16`}
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_42%,rgba(100,81,164,0.08),transparent_52%),radial-gradient(circle_at_82%_68%,rgba(52,110,246,0.06),transparent_45%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-6">
        <div className="relative z-20 flex min-w-0 flex-col items-start gap-6 lg:col-span-6 lg:pr-4">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-light-outline-variant/70 bg-light-surface-container-lowest/90 px-4 py-1.5 shadow-sm backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-electric-blue" />
            <span className="font-mono text-mono-md font-medium text-light-on-surface-variant">
              ESTUDIO DE SOFTWARE & DISEÑO DIGITAL
            </span>
          </div>

          <h1 className="max-w-full min-w-0 text-balance font-display text-display-lg-mobile font-semibold text-light-on-surface md:text-display-lg">
            Transformamos ideas en experiencias digitales.
          </h1>

          <p className="max-w-prose text-pretty font-body text-body-lg text-light-on-surface-variant">
            Diseñamos y desarrollamos soluciones digitales que conectan marcas,
            personas y tecnología para crear nuevas oportunidades.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a href="#contacto" className={btnPrimary}>
              <span className="font-label text-label-lg font-bold">
                Hablemos de tu proyecto
              </span>
            </a>
            <a href="#proyectos" className={btnSecondary}>
              <span className="font-label text-label-lg font-bold">
                Explorar proyectos
              </span>
              <Icon name="arrow_downward" className="text-title-md" />
            </a>
          </div>
        </div>

        <div className="relative lg:col-span-6">
          <div className="relative lg:-my-4 lg:-mr-6">
            <div className="relative overflow-hidden rounded-2xl border border-light-outline-variant/60 bg-light-surface-container-low shadow-xl">
              <img
                src="/images/studio/hero.svg"
                alt="Escultura tecnológica tridimensional de WhoAmI en vidrio translúcido y grafito"
                className="aspect-[4/4] w-full scale-[1.03] object-cover lg:aspect-[10/11]"
              />
              <div
                className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-light-surface-container-lowest/50 ring-inset"
                aria-hidden="true"
              />
            </div>

            <div className="animate-float-gentle absolute -top-5 -left-10 z-30 hidden items-center gap-3 rounded-xl border border-light-outline-variant/70 bg-light-surface-container-lowest/90 px-4 py-3 shadow-lg backdrop-blur-md lg:flex">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-light-secondary-container text-light-on-secondary-container">
                <Icon name="deployed_code" className="text-title-md" />
              </div>
              <div className="flex flex-col">
                <span className="font-label text-label-md font-bold text-light-on-surface">
                  WhoAmI Core OS
                </span>
                <span className="font-mono text-mono-sm font-medium text-light-on-surface-variant">
                  Web · ERP · Ecommerce
                </span>
              </div>
            </div>

            <div className="animate-float-slow absolute top-6 -right-4 z-30 hidden w-56 flex-col gap-2.5 rounded-xl border border-light-outline-variant/70 bg-light-surface-container-lowest/90 p-3.5 shadow-xl backdrop-blur-md lg:flex">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-mono-sm font-medium text-light-secondary">
                  SYS.MONITOR
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-mono-sm font-medium text-light-tertiary">
                  <span className="h-1.5 w-1.5 rounded-full bg-electric-blue" />
                  EN LÍNEA
                </span>
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {[
                  ["API", "99.9%"],
                  ["UI", "v4.2"],
                  ["NODE", "EDGE"],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="flex flex-col rounded-md bg-light-surface-container-low p-2"
                  >
                    <span className="font-mono text-mono-sm font-medium text-light-on-surface-variant">
                      {label}
                    </span>
                    <span className="font-label text-label-md font-bold text-light-on-surface">
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pointer-events-none z-30 mt-4 grid grid-cols-1 items-center gap-4 sm:grid-cols-2 lg:absolute lg:right-4 lg:-bottom-6 lg:-left-12 lg:mt-0">
              <div className="animate-float-slow pointer-events-auto rounded-xl border border-light-outline/40 bg-light-primary-container/95 p-4 text-light-on-primary-container shadow-xl backdrop-blur-md">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="font-mono text-mono-md font-medium text-subtle-silver">
                    core.architecture.ts
                  </span>
                  <span className="h-2 w-2 rounded-full bg-muted-violet" />
                </div>
                <pre className="overflow-x-auto font-mono text-mono-sm leading-relaxed font-medium text-light-on-primary-container">
                  <code>{`const whoami = createPlatform({
  ui: "architectural",
  scale: "enterprise"
});`}</code>
                </pre>
              </div>

              <div className="animate-float-gentle pointer-events-auto flex flex-col justify-between gap-2.5 rounded-xl border border-light-outline-variant/70 bg-light-surface-container-lowest/95 p-4 shadow-xl backdrop-blur-md">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-label text-label-md font-bold text-light-on-surface">
                    Estado del Sistema
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-mono-sm font-medium text-light-tertiary">
                    <span className="h-1.5 w-1.5 rounded-full bg-electric-blue" />
                    ACTIVO
                  </span>
                </div>
                <svg viewBox="0 0 220 44" fill="none" className="h-10 w-full" aria-hidden="true">
                  <path
                    d="M2 34C24 34 32 18 54 20C76 22 86 30 108 16C130 2 148 24 170 14C192 4 204 12 218 8"
                    stroke="#6451A4"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M2 38C30 36 46 28 74 30C102 32 122 22 152 24C182 26 196 18 218 16"
                    stroke="#346EF6"
                    strokeWidth="1.5"
                    strokeDasharray="3 3"
                    strokeLinecap="round"
                  />
                </svg>
                <div className="flex items-center justify-between text-light-on-surface-variant">
                  <span className="font-body text-body-sm">Arquitectura en tiempo real</span>
                  <Icon name="monitoring" className="text-title-md text-light-secondary" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
