import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { Footer } from "@/components/footer/Footer";
import { Logo } from "@/components/navigation/Logo";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { whatsappHref } from "@/lib/content";
import { focusRing, glassPanel } from "@/lib/styles";
import { cn } from "@/lib/utils";

const links = [
  { href: "/servicios", label: "Servicios" },
  { href: "/proyectos", label: "Proyectos" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/blog", label: "Blog" },
] as const;

export function PageShell({
  breadcrumb,
  children,
}: {
  breadcrumb: { name: string; path: string }[];
  children: React.ReactNode;
}) {
  return (
    <div className="relative mx-auto flex min-h-screen w-full max-w-[1600px] flex-col gap-4 px-3 py-3 sm:gap-5 sm:px-4 sm:py-4 md:gap-7 md:px-5 md:py-5 lg:px-6 lg:py-6">
      <div
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-night"
        aria-hidden="true"
      >
        <Image
          src="/images/studio/fondo.jpeg"
          alt=""
          fill
          sizes="100vw"
          className="page-backdrop-image scale-105 object-cover object-center saturate-[0.7] dark:saturate-[0.6]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-night/88 via-night/80 to-night dark:from-night/90 dark:via-night/84" />
      </div>

      <header className="flex items-center justify-between gap-3 rounded-[24px] border border-violet-soft/25 bg-night-raised px-3 py-3 text-ivory shadow-[var(--theme-panel-shadow)] sm:rounded-[28px] sm:px-5">
        <Link href="/" className={cn("flex items-center gap-2.5 text-ivory", focusRing)}>
          <Logo />
          <span className="text-[11px] tracking-[0.22em] uppercase">WhoAmI</span>
        </Link>
        <nav aria-label="Principal" className="hidden items-center gap-1 lg:flex">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-[12px] text-cream hover:bg-violet-soft/10",
                focusRing,
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-3 rounded-full bg-ink py-1.5 pr-1.5 pl-4 text-[12px] font-medium text-paper md:inline-flex"
          >
            Cotizar por WhatsApp
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-paper text-ink">
              <Icon name="arrow_forward" className="text-[16px]" />
            </span>
          </a>
          <details className="relative lg:hidden">
            <summary
              className={cn(
                "flex h-10 cursor-pointer list-none items-center justify-center rounded-full border border-violet-soft/30 bg-night-soft px-3 text-ivory marker:content-none [&::-webkit-details-marker]:hidden",
                focusRing,
              )}
            >
              <Icon name="menu" className="text-title-md" />
              <span className="sr-only">Abrir menú</span>
            </summary>
            <div className="absolute right-0 z-20 mt-2 flex w-52 flex-col gap-2 rounded-2xl border border-violet-soft/25 bg-night-soft p-3 shadow-lg">
              {links.map((item) => (
                <Link key={item.href} href={item.href} className="text-sm text-ivory">
                  {item.label}
                </Link>
              ))}
              <a href={whatsappHref} className="text-sm font-medium text-violet-soft">
                Cotizar por WhatsApp
              </a>
            </div>
          </details>
        </div>
      </header>

      <main className="flex flex-col gap-4">
        <nav aria-label="Ruta" className={cn(glassPanel, "px-5 py-3")}>
          <ol className="flex flex-wrap items-center gap-2 font-body text-body-sm text-mist">
            {breadcrumb.map((item, index) => {
              const last = index === breadcrumb.length - 1;
              return (
                <li key={item.path} className="flex items-center gap-2">
                  {index > 0 ? <span aria-hidden="true">/</span> : null}
                  {last ? (
                    <span className="text-ivory" aria-current="page">
                      {item.name}
                    </span>
                  ) : (
                    <Link href={item.path} className="hover:text-violet-soft">
                      {item.name}
                    </Link>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
        {children}
      </main>
      <Footer />
    </div>
  );
}
