import { About } from "@/components/about/About";
import { Process } from "@/components/about/Process";
import { Contact } from "@/components/footer/Contact";
import { Footer } from "@/components/footer/Footer";
import { Portfolio } from "@/components/portfolio/Portfolio";
import { Capabilities } from "@/components/services/Capabilities";
import { Services } from "@/components/services/Services";
import { StudioFrame } from "@/components/studio/StudioFrame";

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col gap-4 px-3 py-3 md:gap-6 md:px-6 md:py-5">
      <div className="mx-auto w-full max-w-[1440px]">
        <StudioFrame />
      </div>

      <main className="mx-auto flex w-full max-w-[1360px] flex-col gap-gutter-xl md:gap-gutter-2xl">
        <About />
        <Services />
        <Portfolio />
        <Capabilities />
        <Process />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
