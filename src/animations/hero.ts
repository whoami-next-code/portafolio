import gsap from "gsap";
import { motionTokens, prefersReducedMotion } from "@/animations/transitions";

export const heroFadeIn = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
};

export function animateHeroStagger(targets: gsap.TweenTarget) {
  if (prefersReducedMotion()) {
    return gsap.set(targets, { opacity: 1, y: 0 });
  }

  return gsap.fromTo(
    targets,
    { opacity: 0, y: 20 },
    {
      opacity: 1,
      y: 0,
      duration: motionTokens.duration.enter,
      ease: motionTokens.ease.architectural,
      stagger: motionTokens.stagger.editorial,
      clearProps: "transform",
    },
  );
}
