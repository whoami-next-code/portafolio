import { Icon } from "@/components/Icon";
import { btnGhost, btnPrimary, panel } from "@/lib/styles";

export function Contact() {
  return (
    <section
      id="contacto"
      className={`${panel} flex flex-col items-center gap-6 bg-light-surface-container-lowest/90 p-8 text-center shadow-sm md:p-14`}
    >
      <span className="font-mono text-mono-md font-medium text-light-secondary uppercase">
        Siguiente Paso
      </span>
      <h2 className="max-w-3xl text-balance font-display text-display-md-mobile font-semibold text-light-on-surface md:text-display-md">
        Construyamos la próxima etapa digital de tu empresa.
      </h2>
      <p className="max-w-prose text-pretty font-body text-body-lg text-light-on-surface-variant">
        Cuéntanos sobre tu producto, sistema empresarial o plataforma web y
        definamos juntos la arquitectura adecuada.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
        <a href="mailto:hola@whoami.studio" className={btnPrimary}>
          <span className="font-label text-label-lg font-bold">
            Hablemos de tu proyecto
          </span>
        </a>
        <a href="https://wa.me/0000000000" className={btnGhost}>
          <Icon name="calendar_today" className="text-title-md" />
          <span className="font-label text-label-lg font-bold">Agendar reunión</span>
        </a>
      </div>
    </section>
  );
}
