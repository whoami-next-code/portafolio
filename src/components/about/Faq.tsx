import { faqs, whatsappHref } from "@/lib/content";
import { Icon } from "@/components/Icon";
import { eyebrowMono, focusRing, glassPanel } from "@/lib/styles";
import { cn } from "@/lib/utils";

export function Faq() {
  return (
    <section
      id="preguntas"
      className={cn(glassPanel, "flex flex-col gap-8 p-5 sm:p-6 md:p-12 lg:p-14")}
    >
      <div className="flex max-w-2xl flex-col gap-3">
        <span className={eyebrowMono}>Preguntas frecuentes</span>
        <h2 className="text-balance font-display text-display-md-mobile font-semibold text-ivory md:text-display-md">
          Lo que suelen preguntar antes de contratar.
        </h2>
        <p className="text-pretty font-body text-body-md text-mist">
          Respuestas claras para quien busca crear una página web, una tienda
          online o un sistema digital y quiere saber cómo trabajamos.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 md:gap-4">
        {faqs.map((item) => (
          <details
            key={item.question}
            className="group rounded-2xl border border-violet-soft/25 bg-night/45 px-5 py-4 open:border-violet-soft/45 open:bg-night-soft/80"
          >
            <summary className="cursor-pointer list-none font-headline text-title-md font-medium text-ivory marker:content-none [&::-webkit-details-marker]:hidden">
              <span className="flex items-start justify-between gap-4">
                <span>{item.question}</span>
                <Icon
                  name="expand_more"
                  className="mt-0.5 shrink-0 text-[20px] text-violet-soft transition-transform group-open:rotate-180"
                />
              </span>
            </summary>
            <p className="mt-3 max-w-3xl text-pretty font-body text-body-md leading-relaxed text-mist">
              {item.answer}
            </p>
          </details>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-3 border-t border-violet-soft/20 pt-6">
        <p className="font-body text-body-md text-cream">
          ¿Listo para cotizar tu proyecto?
        </p>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper transition-transform hover:-translate-y-0.5",
            focusRing,
          )}
        >
          Escribir por WhatsApp
          <Icon name="arrow_forward" className="text-[16px]" />
        </a>
      </div>
    </section>
  );
}
