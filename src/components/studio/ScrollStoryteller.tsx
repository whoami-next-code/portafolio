"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { ensureScrollTrigger } from "@/animations/scroll";
import { motionTokens, prefersReducedMotion } from "@/animations/transitions";
import { useExperienceStore } from "@/experience/store";

export function ScrollStoryteller() {
  const progressBarRef = useRef<HTMLDivElement>(null);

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
    <div
      className="pointer-events-none fixed top-0 right-0 left-0 z-50 h-[2px] bg-transparent"
      aria-hidden="true"
    >
      <div
        ref={progressBarRef}
        className="h-full w-full origin-left scale-x-0 bg-violet-soft"
      />
    </div>
  );
}
