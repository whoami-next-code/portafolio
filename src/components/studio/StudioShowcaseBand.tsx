"use client";

import gsap from "gsap";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ensureScrollTrigger } from "@/animations/scroll";
import { prefersReducedMotion } from "@/animations/transitions";
import { focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";

type FocusGroup = "all" | "web" | "systems" | "commerce" | "ai";

const focusTabs: Array<{ id: FocusGroup; label: string }> = [
  { id: "all", label: "Vista completa" },
  { id: "web", label: "Web & UI" },
  { id: "systems", label: "Sistemas & ERP" },
  { id: "commerce", label: "E-commerce" },
  { id: "ai", label: "Automatización & IA" },
];

type LayeredElement = {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  group: Exclude<FocusGroup, "all">;
  className: string;
  yFrom: number;
  yTo: number;
  xFrom?: number;
  xTo?: number;
  rotateFrom?: number;
  rotateTo?: number;
};

const layeredElements: LayeredElement[] = [
  {
    id: "panel-code",
    src: "/images/elements/panel-code.png",
    alt: "Panel de código fuente translúcido",
    width: 233,
    height: 212,
    group: "web",
    className: "top-[7%] left-[34%] z-10 w-[18%] max-w-[185px] hidden sm:block",
    yFrom: 26,
    yTo: -34,
    rotateFrom: -3,
    rotateTo: 2,
  },
  {
    id: "panel-analytics",
    src: "/images/elements/panel-analytics.png",
    alt: "Panel de analítica en tiempo real",
    width: 218,
    height: 201,
    group: "systems",
    className: "top-[5%] right-[12%] z-10 w-[19%] max-w-[195px]",
    yFrom: 34,
    yTo: -42,
    rotateFrom: 3,
    rotateTo: -2,
  },
  {
    id: "monitor",
    src: "/images/elements/monitor.png",
    alt: "Monitor curvo de desarrollo",
    width: 288,
    height: 282,
    group: "web",
    className: "top-[16%] left-[42%] z-20 w-[26%] max-w-[260px]",
    yFrom: 14,
    yTo: -20,
    xFrom: -12,
    xTo: 6,
  },
  {
    id: "pc-tower",
    src: "/images/elements/pc-tower.png",
    alt: "Estación de trabajo PC",
    width: 190,
    height: 233,
    group: "systems",
    className: "top-[18%] right-[18%] z-20 w-[16%] max-w-[165px]",
    yFrom: 22,
    yTo: -18,
    xFrom: 10,
    xTo: -8,
  },
  {
    id: "keyboard",
    src: "/images/elements/keyboard.png",
    alt: "Teclado mecánico",
    width: 272,
    height: 109,
    group: "web",
    className: "bottom-[26%] left-[44%] z-20 w-[21%] max-w-[205px] hidden md:block",
    yFrom: 18,
    yTo: -10,
    xFrom: -18,
    xTo: 12,
  },
  {
    id: "mouse",
    src: "/images/elements/mouse.png",
    alt: "Mouse inalámbrico",
    width: 92,
    height: 55,
    group: "web",
    className: "bottom-[29%] left-[64%] z-20 w-[6.5%] max-w-[66px] hidden md:block",
    yFrom: 14,
    yTo: -12,
    xFrom: 14,
    xTo: -8,
  },
  {
    id: "laptop",
    src: "/images/elements/laptop.png",
    alt: "Laptop con interfaz comercial",
    width: 276,
    height: 218,
    group: "commerce",
    className: "bottom-[16%] right-[6%] z-20 w-[24%] max-w-[235px]",
    yFrom: 28,
    yTo: -26,
    xFrom: 16,
    xTo: -10,
  },
  {
    id: "panel-ai",
    src: "/images/elements/panel-ai.png",
    alt: "Diagrama de flujos e inteligencia artificial",
    width: 162,
    height: 154,
    group: "ai",
    className: "bottom-[6%] left-[52%] z-30 w-[17%] max-w-[165px]",
    yFrom: 42,
    yTo: -36,
    rotateFrom: -2,
    rotateTo: 3,
  },
  {
    id: "cluster",
    src: "/images/elements/cluster.png",
    alt: "Clúster modular arquitectónico",
    width: 125,
    height: 103,
    group: "systems",
    className: "top-[42%] left-[29%] z-30 w-[11%] max-w-[115px] hidden sm:block",
    yFrom: -20,
    yTo: 32,
    rotateFrom: -6,
    rotateTo: 6,
  },
  {
    id: "crystal-cube",
    src: "/images/elements/crystal-cube.png",
    alt: "Cubo de vidrio translúcido",
    width: 101,
    height: 103,
    group: "commerce",
    className: "bottom-[18%] left-[34%] z-20 w-[9%] max-w-[92px]",
    yFrom: 20,
    yTo: -18,
  },
  {
    id: "voxel-cube",
    src: "/images/elements/voxel-cube.png",
    alt: "Cubo modular metálico",
    width: 56,
    height: 59,
    group: "systems",
    className: "bottom-[16%] left-[42%] z-20 w-[5.5%] max-w-[54px] hidden md:block",
    yFrom: 16,
    yTo: -14,
  },
  {
    id: "lattice",
    src: "/images/elements/lattice.png",
    alt: "Retícula cúbica estructural",
    width: 92,
    height: 95,
    group: "ai",
    className: "top-[32%] right-[4%] z-20 w-[9%] max-w-[92px]",
    yFrom: -24,
    yTo: 26,
    rotateFrom: 6,
    rotateTo: -6,
  },
  {
    id: "sphere-lg",
    src: "/images/elements/sphere-lg.png",
    alt: "Esfera metálica",
    width: 65,
    height: 66,
    group: "ai",
    className: "bottom-[8%] right-[20%] z-30 w-[5.5%] max-w-[56px]",
    yFrom: 28,
    yTo: -30,
  },
  {
    id: "ring",
    src: "/images/elements/ring.png",
    alt: "Anillo metálico flotante",
    width: 64,
    height: 70,
    group: "commerce",
    className: "top-[16%] right-[4%] z-30 w-[5.5%] max-w-[58px] hidden sm:block",
    yFrom: -22,
    yTo: 24,
    rotateFrom: -12,
    rotateTo: 12,
  },
];

export function StudioShowcaseBand() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeGroup, setActiveGroup] = useState<FocusGroup>("all");

  useEffect(() => {
    const container = sectionRef.current;
    if (!container || prefersReducedMotion()) return;

    ensureScrollTrigger();

    const ctx = gsap.context(() => {
      // Animated studio backdrop (recurso.jpeg): slow architectural zoom & drift
      gsap.fromTo(
        "[data-recurso-stage]",
        { scale: 1.09, y: -18 },
        {
          scale: 1.0,
          y: 18,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.15,
          },
        },
      );

      // Diagonal cinematic light sweep across the stage
      gsap.fromTo(
        "[data-stage-light-sweep]",
        { xPercent: -35, opacity: 0.2 },
        {
          xPercent: 45,
          opacity: 0.5,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        },
      );

      // Differential depth parallax for every overlapping element
      layeredElements.forEach((item) => {
        const el = container.querySelector(`[data-element-id="${item.id}"]`);
        if (!el) return;

        gsap.fromTo(
          el,
          {
            y: item.yFrom,
            x: item.xFrom ?? 0,
            rotation: item.rotateFrom ?? 0,
          },
          {
            y: item.yTo,
            x: item.xTo ?? 0,
            rotation: item.rotateTo ?? 0,
            ease: "none",
            scrollTrigger: {
              trigger: container,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          },
        );
      });
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Arquitectura tecnológica en capas"
      className="relative overflow-hidden rounded-[28px] border border-cream/40 bg-warm-beige shadow-[0_28px_70px_-28px_rgba(0,0,0,0.65)]"
    >
      <div className="relative min-h-[420px] sm:min-h-[470px] lg:min-h-[520px]">
        {/* Animated architectural studio environment (recurso.jpeg) */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div data-recurso-stage className="relative h-full w-full will-change-transform">
            <Image
              src="/images/studio/recurso.jpeg"
              alt=""
              fill
              sizes="(max-width: 1360px) 100vw, 1360px"
              className="object-cover object-center"
            />
          </div>
          <div
            data-stage-light-sweep
            className="absolute -inset-y-12 w-[55%] rotate-12 bg-gradient-to-r from-transparent via-white/30 to-transparent blur-2xl"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-night/90 via-night/55 to-transparent lg:via-night/35 dark:from-night/88 dark:via-night/55 dark:to-night/10 dark:lg:via-night/30" />
        </div>

        {/* Overlapping 3D-rendered elements from elementos.png */}
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          aria-hidden="true"
        >
          {layeredElements.map((item) => {
            const dimmed = activeGroup !== "all" && item.group !== activeGroup;
            const emphasized = activeGroup !== "all" && item.group === activeGroup;

            return (
              <div
                key={item.id}
                data-element-id={item.id}
                className={cn(
                  "absolute transition-all duration-300 will-change-transform",
                  item.className,
                  dimmed && "opacity-30 blur-[1px] scale-95",
                  emphasized && "scale-105 drop-shadow-[0_18px_28px_rgba(85,65,165,0.28)]",
                )}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  className="h-auto w-full select-none"
                />
              </div>
            );
          })}
        </div>

        {/* Editorial Anchor & Layer Selector */}
        <div className="relative z-40 flex h-full min-h-[420px] flex-col justify-between p-6 sm:min-h-[470px] md:p-10 lg:min-h-[520px] lg:max-w-[33rem]">
          <div className="flex flex-col gap-3 rounded-2xl border border-violet-soft/30 bg-night-raised/80 p-5 shadow-[0_0_40px_-16px_rgba(85,65,165,0.55)] backdrop-blur-md">
            <span className="font-mono text-mono-md font-medium tracking-wider text-violet-soft uppercase">
              Ecosistema Modular
            </span>
            <h2 className="text-balance font-headline text-headline-lg-mobile font-medium text-ivory md:text-headline-lg">
              Hardware, software e IA trabajando en un mismo plano.
            </h2>
            <p className="text-pretty font-body text-body-md text-mist">
              Cada proyecto articula diseño editorial, sistemas empresariales, comercio
              digital y flujos automatizados como piezas independientes y conectadas.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {focusTabs.map((tab) => {
              const active = activeGroup === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveGroup(tab.id)}
                  aria-pressed={active}
                  className={cn(
                    "rounded-full border px-3.5 py-1.5 font-label text-label-md font-bold backdrop-blur-md transition-all",
                    focusRing,
                    active
                      ? "border-deep-violet bg-deep-violet text-ivory shadow-[0_0_20px_-6px_rgba(85,65,165,0.9)]"
                      : "border-cream/30 bg-night/70 text-cream hover:border-violet-soft",
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
