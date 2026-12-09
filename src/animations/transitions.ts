export const motionTokens = {
  duration: {
    micro: 0.18,
    enter: 0.55,
    camera: 0.95,
    exit: 0.22,
  },
  ease: {
    stateChange: "power2.out",
    architectural: "power3.out",
    cameraGlide: "power2.inOut",
  },
  stagger: {
    tight: 0.06,
    editorial: 0.1,
  },
} as const;

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export const pageTransition = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: 0.35, ease: "easeInOut" as const },
};
