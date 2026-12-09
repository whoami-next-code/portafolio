export const experienceColors = {
  sand: "#EFE7DB",
  sandDeep: "#D9CFC0",
  platform: "#FBF7F0",
  platformEdge: "#B8AD9C",
  graphite: "#2A2723",
  violet: "#6451A4",
  violetSoft: "#8B7BB8",
} as const;

export const experienceCamera = {
  position: [3.6, 2.4, 5.2] as const,
  fov: 36,
  near: 0.1,
  far: 60,
  lookAt: [0.35, 0.35, 0] as const,
} as const;

export const experiencePerformance = {
  dprDesktop: [1, 1.5] as const,
  dprMobile: [1, 1.15] as const,
} as const;
