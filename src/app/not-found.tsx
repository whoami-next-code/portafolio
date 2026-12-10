import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/site/PageShell";
import { glassPanel } from "@/lib/styles";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Página no encontrada",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <PageShell breadcrumb={[{ name: "Inicio", path: "/" }, { name: "No encontrada", path: "/404" }]}>
      <section className={cn(glassPanel, "p-8 md:p-12")}>
        <h1 className="font-display text-display-md-mobile font-semibold text-ivory md:text-display-md">
          Esta página no existe
        </h1>
        <p className="mt-4 max-w-xl font-body text-body-lg text-mist">
          El enlace no corresponde a una página publicada. Puedes volver al inicio o ver los servicios.
        </p>
        <div className="mt-6 flex flex-wrap gap-4">
          <Link href="/" className="font-label text-label-lg font-bold text-ivory hover:text-violet-soft">
            Ir al inicio
          </Link>
          <Link href="/servicios" className="font-label text-label-lg font-bold text-cream hover:text-violet-soft">
            Ver servicios
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
