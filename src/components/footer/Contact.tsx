import { Icon } from "@/components/Icon";
import { btnGhost, btnPrimary, eyebrowMono, glassPanel } from "@/lib/styles";
import { cn } from "@/lib/utils";

export function Contact() {
  return (
    <section
      id="contacto"
      className={cn(
        glassPanel,
        "relative flex flex-col items-center gap-6 overflow-hidden bg-ivory/92 p-8 text-center md:p-16",
      )}
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(85,65,165,0.12),transparent_60%)]"
        aria-hidden="true"
      />

      <span className={cn(eyebrowMono, "relative z-10")}>Siguiente Paso</span>
      <h2 className="relative z-10 max-w-3xl text-balance font-display text-display-md-mobile font-semibold text-graphite md:text-display-md">
        Construyamos la próxima etapa digital de tu empresa.
      </h2>
      <p className="relative z-10 max-w-prose text-pretty font-body text-body-lg text-light-on-surface-variant">
        Cuéntanos sobre tu producto, sistema empresarial o plataforma web y
        definamos juntos la arquitectura adecuada.
      </p>
      <div className="relative z-10 flex flex-wrap items-center justify-center gap-4 pt-2">
        <a href="mailto:hola@whoami.studio" className={btnPrimary}>
          <span className="font-label text-label-lg font-bold">
            Hablemos de tu proyecto
          </span>
          <Icon name="arrow_forward" className="text-[18px]" />
        </a>
        <a href="https://wa.me/0000000000" className={btnGhost}>
          <Icon name="calendar_today" className="text-title-md text-deep-violet" />
          <span className="font-label text-label-lg font-bold">Agendar reunión</span>
        </a>
      </div>
    </section>
  );
}
