import { About } from "@/components/about/About";
import { Process } from "@/components/about/Process";
import { Contact } from "@/components/footer/Contact";
import { Footer } from "@/components/footer/Footer";
import { Hero } from "@/components/hero/Hero";
import { Header } from "@/components/navigation/Header";
import { Portfolio } from "@/components/portfolio/Portfolio";
import { Capabilities } from "@/components/services/Capabilities";
import { Services } from "@/components/services/Services";

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col gap-4 px-4 py-4 md:gap-6 md:px-8 md:py-6">
      <Header />
      <main className="mx-auto flex w-full max-w-[1360px] flex-col gap-gutter-xl md:gap-gutter-2xl">
        <Hero />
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
