import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motionTokens, prefersReducedMotion } from "@/animations/transitions";

let registered = false;

export function ensureScrollTrigger() {
  if (typeof window === "undefined") return;
  if (!registered) {
    gsap.registerPlugin(ScrollTrigger);
    registered = true;
  }
}

export function createEditorialReveal(
  trigger: gsap.DOMTarget,
  targets: gsap.TweenTarget,
) {
  if (prefersReducedMotion()) {
    return gsap.set(targets, { opacity: 1, y: 0 });
  }

  ensureScrollTrigger();

  return gsap.fromTo(
    targets,
    { opacity: 0, y: 26 },
    {
      opacity: 1,
      y: 0,
      duration: motionTokens.duration.enter,
      ease: motionTokens.ease.architectural,
      stagger: motionTokens.stagger.tight,
      clearProps: "transform",
      scrollTrigger: {
        trigger,
        start: "top 84%",
        once: true,
      },
    },
  );
}

export function createScrubParallax(
  trigger: gsap.DOMTarget,
  target: gsap.TweenTarget,
  vars: {
    yFrom?: number;
    yTo?: number;
    xFrom?: number;
    xTo?: number;
    rotateFrom?: number;
    rotateTo?: number;
    scaleFrom?: number;
    scaleTo?: number;
    scrub?: number | boolean;
    start?: string;
    end?: string;
  },
) {
  if (prefersReducedMotion()) return null;

  ensureScrollTrigger();

  return gsap.fromTo(
    target,
    {
      y: vars.yFrom ?? 0,
      x: vars.xFrom ?? 0,
      rotation: vars.rotateFrom ?? 0,
      scale: vars.scaleFrom ?? 1,
    },
    {
      y: vars.yTo ?? 0,
      x: vars.xTo ?? 0,
      rotation: vars.rotateTo ?? 0,
      scale: vars.scaleTo ?? 1,
      ease: "none",
      scrollTrigger: {
        trigger,
        start: vars.start ?? "top bottom",
        end: vars.end ?? "bottom top",
        scrub: vars.scrub ?? 1,
      },
    },
  );
}

export const scrollReveal = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
};
