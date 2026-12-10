import Image from "next/image";
import { About } from "@/components/about/About";
import { HomeJsonLd } from "@/components/seo/JsonLd";
import { Faq } from "@/components/about/Faq";
import { Process } from "@/components/about/Process";
import { Contact } from "@/components/footer/Contact";
import { Footer } from "@/components/footer/Footer";
import { Portfolio } from "@/components/portfolio/Portfolio";
import { Capabilities } from "@/components/services/Capabilities";
import { Services } from "@/components/services/Services";
import { ScrollStoryteller } from "@/components/studio/ScrollStoryteller";
import { StudioFrame } from "@/components/studio/StudioFrame";
import { StudioShowcaseBand } from "@/components/studio/StudioShowcaseBand";
import { createMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata = createMetadata({
  title: siteConfig.title,
  description: siteConfig.description,
  path: "/",
});

export default function Home() {
  return (
    <div className="relative mx-auto flex min-h-screen w-full max-w-[1600px] flex-col gap-4 px-3 py-3 sm:gap-5 sm:px-4 sm:py-4 md:gap-7 md:px-5 md:py-5 lg:px-6 lg:py-6">
      <HomeJsonLd />
      <ScrollStoryteller />

      {/* Unified atmospheric architectural studio backdrop */}
      <div
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-night"
        aria-hidden="true"
      >
        <Image
          src="/images/studio/fondo.jpeg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="page-backdrop-image scale-105 object-cover object-center saturate-[0.7] dark:saturate-[0.6]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-night/88 via-night/80 to-night dark:from-night/90 dark:via-night/84" />
      </div>

      <div className="w-full" data-section="inicio">
        <StudioFrame />
      </div>

      <main className="flex w-full flex-col gap-gutter-xl md:gap-gutter-2xl">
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

        <div data-section="preguntas" data-reveal>
          <Faq />
        </div>

        <div data-section="contacto" data-reveal>
          <Contact />
        </div>
      </main>

      <Footer />
    </div>
  );
}
