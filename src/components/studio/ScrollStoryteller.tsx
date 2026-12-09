"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { ensureScrollTrigger } from "@/animations/scroll";
import { motionTokens, prefersReducedMotion } from "@/animations/transitions";
import { useExperienceStore } from "@/experience/store";
import { focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";

const sections = [
  { id: "inicio", label: "Inicio" },
  { id: "nosotros", label: "Nosotros" },
  { id: "servicios", label: "Servicios" },
  { id: "proyectos", label: "Proyectos" },
  { id: "capacidades", label: "Capacidades" },
  { id: "metodologia", label: "Metodología" },
  { id: "contacto", label: "Contacto" },
] as const;

export function ScrollStoryteller() {
  const progressBarRef = useRef<HTMLDivElement>(null);
  const activeSection = useExperienceStore((state) => state.activeSection);

  useEffect(() => {
    ensureScrollTrigger();
    const reduced = prefersReducedMotion();

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: document.documentElement,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          useExperienceStore.getState().setScrollProgress(self.progress);
          if (progressBarRef.current) {
            progressBarRef.current.style.transform = `scaleX(${self.progress})`;
          }
        },
      });

      const sectionEls = gsap.utils.toArray<HTMLElement>("[data-section]");
      sectionEls.forEach((el) => {
        const id = el.dataset.section;
        if (!id) return;
        ScrollTrigger.create({
          trigger: el,
          start: "top 55%",
          end: "bottom 45%",
          onEnter: () => useExperienceStore.getState().setActiveSection(id),
          onEnterBack: () => useExperienceStore.getState().setActiveSection(id),
        });
      });

      if (!reduced) {
        const revealEls = gsap.utils.toArray<HTMLElement>("[data-reveal]");
        revealEls.forEach((el) => {
          gsap.fromTo(
            el,
            { opacity: 0, y: 28 },
            {
              opacity: 1,
              y: 0,
              duration: motionTokens.duration.enter,
              ease: motionTokens.ease.architectural,
              clearProps: "transform",
              scrollTrigger: {
                trigger: el,
                start: "top 86%",
                once: true,
              },
            },
          );
        });
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* Subtle architectural top progress hairline */}
      <div
        className="pointer-events-none fixed top-0 right-0 left-0 z-50 h-[2px] bg-transparent"
        aria-hidden="true"
      >
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left scale-x-0 bg-gradient-to-r from-deep-violet via-electric-blue to-deep-violet"
        />
      </div>

      {/* Discreet section telemetry rail on wide screens */}
      <nav
        aria-label="Progreso de secciones"
        className="pointer-events-auto fixed top-1/2 right-4 z-40 hidden -translate-y-1/2 flex-col items-end gap-2 rounded-2xl border border-white/70 bg-ivory/75 p-2 shadow-sm backdrop-blur-md 2xl:flex"
      >
        {sections.map((section) => {
          const active = activeSection === section.id;
          return (
            <a
              key={section.id}
              href={`#${section.id}`}
              aria-current={active ? "location" : undefined}
              className={cn(
                "group flex items-center gap-2 rounded-full px-2 py-1 text-[10px] font-mono tracking-wider uppercase transition-colors",
                focusRing,
                active
                  ? "text-deep-violet font-bold"
                  : "text-light-on-surface-variant hover:text-graphite",
              )}
            >
              <span
                className={cn(
                  "transition-opacity",
                  active ? "opacity-100" : "opacity-0 group-hover:opacity-100",
                )}
              >
                {section.label}
              </span>
              <span
                className={cn(
                  "block rounded-full transition-all",
                  active
                    ? "h-2 w-2 bg-deep-violet"
                    : "h-1.5 w-1.5 bg-light-outline-variant group-hover:bg-graphite",
                )}
              />
            </a>
          );
        })}
      </nav>
    </>
  );
}
