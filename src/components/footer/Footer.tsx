import { Logo } from "@/components/navigation/Logo";
import { facebookHref, footerColumns, whatsappHref } from "@/lib/content";
import { focusRing, glassPanel } from "@/lib/styles";
import { cn } from "@/lib/utils";

export function Footer() {
  return (
    <footer
      className={cn(
        glassPanel,
        "mx-auto mt-2 w-full max-w-[1360px] p-6 sm:p-8 md:p-10",
      )}
    >
      <div className="grid grid-cols-1 gap-8 border-b border-violet-soft/20 pb-8 md:grid-cols-12">
        <div className="flex flex-col gap-3 md:col-span-5">
          <div className="flex items-center gap-2.5">
            <Logo size={24} />
            <span className="font-title text-title-md font-bold text-ivory">
              WhoAmI
            </span>
          </div>
          <p className="max-w-sm font-body text-body-sm leading-relaxed text-mist">
            Estudio de desarrollo de software, diseño de interfaces y sistemas
            digitales.
          </p>
        </div>

        <div className="flex flex-col gap-2.5 md:col-span-2">
          <span className="font-label text-label-md font-bold text-violet-soft uppercase">
            Estudio
          </span>
          {footerColumns.studio.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={cn(
                "w-fit rounded font-body text-body-sm text-mist transition-colors hover:text-violet-soft",
                focusRing,
              )}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex flex-col gap-2.5 md:col-span-3">
          <span className="font-label text-label-md font-bold text-violet-soft uppercase">
            Soluciones
          </span>
          {footerColumns.solutions.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={cn(
                "w-fit rounded font-body text-body-sm text-mist transition-colors hover:text-violet-soft",
                focusRing,
              )}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex flex-col gap-2.5 md:col-span-2">
          <span className="font-label text-label-md font-bold text-violet-soft uppercase">
            Contacto
          </span>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "w-fit rounded font-body text-body-sm text-mist transition-colors hover:text-violet-soft",
              focusRing,
            )}
          >
            WhatsApp
          </a>
          <a
            href={facebookHref}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "w-fit rounded font-body text-body-sm text-mist transition-colors hover:text-violet-soft",
              focusRing,
            )}
          >
            Facebook
          </a>
        </div>
      </div>

      <div className="pt-6 text-mist">
        <span className="font-body text-body-sm">
          © {new Date().getFullYear()} WhoAmI. Todos los derechos reservados.
        </span>
      </div>
    </footer>
  );
}
