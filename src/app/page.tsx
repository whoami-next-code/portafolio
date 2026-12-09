import Image from "next/image";
import { About } from "@/components/about/About";
import { Process } from "@/components/about/Process";
import { Contact } from "@/components/footer/Contact";
import { Footer } from "@/components/footer/Footer";
import { Portfolio } from "@/components/portfolio/Portfolio";
import { Capabilities } from "@/components/services/Capabilities";
import { Services } from "@/components/services/Services";
import { ScrollStoryteller } from "@/components/studio/ScrollStoryteller";
import { StudioFrame } from "@/components/studio/StudioFrame";
import { StudioShowcaseBand } from "@/components/studio/StudioShowcaseBand";

export default function Home() {
  return (
    <div className="relative flex min-h-screen w-full flex-col gap-4 px-3 py-3 md:gap-6 md:px-6 md:py-5">
      <ScrollStoryteller />

      {/* Unified atmospheric architectural studio backdrop */}
      <div
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-warm-beige"
        aria-hidden="true"
      >
        <Image
          src="/images/studio/fondo.jpeg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="scale-105 object-cover object-center opacity-25 saturate-[0.85]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-warm-beige/80 via-warm-beige/72 to-warm-beige/90 backdrop-blur-[2px]" />
      </div>

      <div className="mx-auto w-full max-w-[1440px]" data-section="inicio">
        <StudioFrame />
      </div>

      <main className="mx-auto flex w-full max-w-[1360px] flex-col gap-gutter-xl md:gap-gutter-2xl">
        <div data-section="nosotros" data-reveal>
          <About />
        </div>

        <div data-reveal>
          <StudioShowcaseBand />
        </div>

        <div data-section="servicios" data-reveal>
          <Services />
        </div>

        <div data-section="proyectos" data-reveal>
          <Portfolio />
        </div>

        <div data-section="capacidades" data-reveal>
          <Capabilities />
        </div>

        <div id="metodologia" data-section="metodologia" data-reveal>
          <Process />
        </div>

        <div data-section="contacto" data-reveal>
          <Contact />
        </div>
      </main>

      <Footer />
    </div>
  );
}
