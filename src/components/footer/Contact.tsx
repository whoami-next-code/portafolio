import { Icon } from "@/components/Icon";
import { facebookHref, whatsappHref } from "@/lib/content";
import { eyebrowMono, focusRing, glassPanel } from "@/lib/styles";
import { cn } from "@/lib/utils";

export function Contact() {
  return (
    <section
      id="contacto"
      className={cn(
        glassPanel,
        "relative flex flex-col items-center gap-6 overflow-hidden p-6 text-center sm:p-8 md:p-16",
      )}
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(85,65,165,0.38),transparent_62%)]"
        aria-hidden="true"
      />

      <span className={cn(eyebrowMono, "relative z-10")}>Cotiza tu proyecto</span>
      <h2 className="relative z-10 max-w-3xl text-balance font-display text-display-md-mobile font-semibold text-ivory md:text-display-md">
        ¿Necesitas una página web, tienda o sistema? Empecemos hoy.
      </h2>
      <p className="relative z-10 max-w-prose text-pretty font-body text-body-lg text-mist">
        Cuéntanos qué quieres lograr — atraer clientes, vender online u ordenar
        tu operación — y te proponemos el alcance con claridad por WhatsApp.
      </p>
      <div className="relative z-10 flex flex-wrap items-center justify-center gap-3 pt-2">
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "inline-flex w-full items-center justify-center gap-2 rounded-full bg-deep-violet px-6 py-3 text-paper shadow-[0_16px_40px_-16px_rgba(85,65,165,0.9)] transition-all duration-state-change hover:-translate-y-0.5 hover:bg-violet-soft hover:text-ink sm:w-auto",
            focusRing,
          )}
        >
          <span className="font-label text-label-lg font-bold">
            Solicitar cotización por WhatsApp
          </span>
          <Icon name="arrow_forward" className="text-[18px]" />
        </a>
        <a
          href={facebookHref}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "inline-flex w-full items-center justify-center gap-2 rounded-full border border-violet-soft/40 bg-night-soft px-6 py-3 text-ivory transition-all duration-state-change hover:-translate-y-0.5 hover:border-violet-soft hover:bg-violet-soft/15 sm:w-auto",
            focusRing,
          )}
        >
          <Icon name="public" className="text-[18px]" />
          <span className="font-label text-label-lg font-bold">Facebook</span>
        </a>
      </div>
    </section>
  );
}
