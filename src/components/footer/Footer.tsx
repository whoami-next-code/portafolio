import { Logo } from "@/components/navigation/Logo";
import { footerColumns } from "@/lib/content";

export function Footer() {
  return (
    <footer className="mx-auto mt-6 w-full max-w-[1360px] rounded-2xl border border-light-outline-variant/60 bg-light-surface/80 p-8 backdrop-blur-md md:p-10">
      <div className="grid grid-cols-1 gap-8 border-b border-light-outline-variant/50 pb-8 md:grid-cols-12">
        <div className="flex flex-col gap-3 md:col-span-5">
          <div className="flex items-center gap-2.5">
            <Logo size={24} />
            <span className="font-title text-title-md font-bold text-light-on-surface">
              WhoAmI
            </span>
          </div>
          <p className="max-w-sm font-body text-body-sm text-light-on-surface-variant">
            Estudio internacional de desarrollo de software, diseño de interfaces y
            sistemas digitales.
          </p>
        </div>

        <div className="flex flex-col gap-2.5 md:col-span-2">
          <span className="font-label text-label-md font-bold text-light-on-surface uppercase">
            Estudio
          </span>
          {footerColumns.studio.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="font-body text-body-sm text-light-on-surface-variant hover:text-light-on-surface"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex flex-col gap-2.5 md:col-span-3">
          <span className="font-label text-label-md font-bold text-light-on-surface uppercase">
            Soluciones
          </span>
          {footerColumns.solutions.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="font-body text-body-sm text-light-on-surface-variant hover:text-light-on-surface"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex flex-col gap-2.5 md:col-span-2">
          <span className="font-label text-label-md font-bold text-light-on-surface uppercase">
            Contacto
          </span>
          <a
            href="mailto:hola@whoami.studio"
            className="font-body text-body-sm text-light-on-surface-variant hover:text-light-on-surface"
          >
            hola@whoami.studio
          </a>
          <a
            href="#contacto"
            className="font-body text-body-sm text-light-on-surface-variant hover:text-light-on-surface"
          >
            WhatsApp Directo
          </a>
        </div>
      </div>

      <div className="flex flex-col items-center justify-between gap-4 pt-6 text-light-on-surface-variant sm:flex-row">
        <span className="font-body text-body-sm">
          © {new Date().getFullYear()} WhoAmI. Todos los derechos reservados.
        </span>
        <span className="font-mono text-mono-sm font-medium">ARCH.SYS // ES-INTL</span>
      </div>
    </footer>
  );
}
