export const experienceColors = {
  // Core Art Direction Palette
  warmBeige: "#D8CCBA",
  ivory: "#F4F0E9",
  graphite: "#202027",
  deepViolet: "#5541A5",
  softGray: "#E8E5E0",

  // Architectural Studio Surfaces & Accents
  sand: "#D8CCBA",
  sandDeep: "#C9BCA8",
  cyclorama: "#DDD2C2",
  platform: "#EAE3D8",
  platformEdge: "#C5B9A7",
  metalBrushed: "#B6B4BA",
  metalChrome: "#D4D2D8",
  violet: "#5541A5",
  violetSoft: "#7E6BC4",
  electricBlue: "#346EF6",
  screenDark: "#15161D",
  screenLight: "#F4F0E9",
  shadowTint: "#5B5042",
} as const;

export const experienceMaterials = {
  cyclorama: {
    color: experienceColors.cyclorama,
    roughness: 0.94,
    metalness: 0.02,
  },
  platformStone: {
    color: experienceColors.platform,
    roughness: 0.86,
    metalness: 0.04,
    envMapIntensity: 0.45,
  },
  graphiteMatte: {
    color: experienceColors.graphite,
    roughness: 0.42,
    metalness: 0.35,
    envMapIntensity: 0.75,
  },
  aluminumSpaceGray: {
    color: "#6C6D75",
    roughness: 0.32,
    metalness: 0.78,
    envMapIntensity: 0.9,
  },
  brushedSteel: {
    color: experienceColors.metalChrome,
    roughness: 0.18,
    metalness: 0.92,
    envMapIntensity: 1.15,
  },
  crystalGlass: {
    color: "#F7F5F2",
    roughness: 0.06,
    metalness: 0.0,
    transmission: 0.88,
    ior: 1.5,
    thickness: 0.65,
    envMapIntensity: 1.1,
  },
  frostedPanel: {
    color: "#F4F0E9",
    roughness: 0.24,
    metalness: 0.05,
    transmission: 0.55,
    ior: 1.42,
    thickness: 0.12,
    transparent: true,
    opacity: 0.88,
  },
  violetAccent: {
    color: experienceColors.deepViolet,
    roughness: 0.35,
    metalness: 0.25,
    emissive: experienceColors.deepViolet,
    emissiveIntensity: 0.35,
  },
} as const;

export const experienceCamera = {
  position: [3.6, 2.35, 5.4] as const,
  fov: 35,
  near: 0.1,
  far: 60,
  lookAt: [0.15, 0.55, 0] as const,
  explore: {
    minDistance: 3.2,
    maxDistance: 9.5,
    minPolarAngle: Math.PI * 0.18,
    maxPolarAngle: Math.PI * 0.48,
    dampingFactor: 0.06,
  },
  presets: {
    hero: {
      position: [3.6, 2.35, 5.4] as const,
      lookAt: [0.15, 0.55, 0] as const,
    },
    workstation: {
      position: [1.8, 1.75, 3.6] as const,
      lookAt: [-0.2, 0.82, 0.05] as const,
    },
    systems: {
      position: [3.4, 1.9, 3.3] as const,
      lookAt: [1.1, 0.72, 0.35] as const,
    },
    architecture: {
      position: [-2.1, 2.2, 4.6] as const,
      lookAt: [0.1, 0.7, 0] as const,
    },
  },
} as const;

export const experiencePerformance = {
  dprDesktop: [1, 1.75] as const,
  dprBalanced: [1, 1.35] as const,
  dprMobile: [1, 1.15] as const,
} as const;

export type QualityTier = "high" | "balanced" | "low";

export type InteractiveAssetMeta = {
  id: string;
  label: string;
  category: string;
  description: string;
  sectionHref: string;
  focusTarget: readonly [number, number, number];
  cameraPosition: readonly [number, number, number];
};

export const interactiveAssetsCatalog: Record<string, InteractiveAssetMeta> = {
  monitor: {
    id: "monitor",
    label: "Arquitectura Frontend & UI",
    category: "01 / DESARROLLO WEB",
    description:
      "Interfaces corporativas, aplicaciones web en Next.js y sistemas visuales con alto rendimiento.",
    sectionHref: "#servicios",
    focusTarget: [-0.25, 1.18, -0.22],
    cameraPosition: [1.35, 1.85, 2.75],
  },
  workstation: {
    id: "workstation",
    label: "Núcleo de Sistemas Empresariales",
    category: "02 / SOFTWARE A MEDIDA",
    description:
      "Infraestructura backend, ERP, CRM, control de inventarios y flujos operativos sincronizados.",
    sectionHref: "#capacidades",
    focusTarget: [1.28, 1.05, -0.16],
    cameraPosition: [2.75, 1.75, 2.65],
  },
  laptop: {
    id: "laptop",
    label: "Comercio Digital & Catálogos",
    category: "03 / E-COMMERCE",
    description:
      "Tiendas online B2B/B2C multidispositivo conectadas con inventario, pagos y facturación.",
    sectionHref: "#proyectos",
    focusTarget: [1.75, 0.56, 0.72],
    cameraPosition: [2.95, 1.45, 3.15],
  },
  panelCode: {
    id: "panelCode",
    label: "Ingeniería de Código & APIs",
    category: "04 / INTEGRACIONES",
    description:
      "Servicios REST/GraphQL, webhooks empresariales y arquitectura modular escalable en TypeScript.",
    sectionHref: "#capacidades",
    focusTarget: [-1.42, 1.74, -0.68],
    cameraPosition: [-0.15, 2.15, 2.45],
  },
  panelAnalytics: {
    id: "panelAnalytics",
    label: "Telemetría & Paneles de Control",
    category: "05 / SISTEMAS OPERATIVOS",
    description:
      "Visualización en tiempo real de despachos, cotizaciones y operaciones administrativas.",
    sectionHref: "#servicios",
    focusTarget: [1.88, 1.88, -0.88],
    cameraPosition: [2.85, 2.25, 2.35],
  },
  panelAiFlow: {
    id: "panelAiFlow",
    label: "Automatización e Inteligencia Artificial",
    category: "06 / IA & FLUJOS",
    description:
      "Orquestación de procesos repetitivos, agentes contextuales e integraciones inteligentes.",
    sectionHref: "#capacidades",
    focusTarget: [0.55, 0.68, 1.25],
    cameraPosition: [1.75, 1.25, 3.45],
  },
  crystalCube: {
    id: "crystalCube",
    label: "Claridad & Criterio Editorial",
    category: "FILOSOFÍA WHOAMI",
    description:
      "Superficies transparentes, precisión visual y cero plantillas genéricas en cada entrega.",
    sectionHref: "#nosotros",
    focusTarget: [-1.48, 0.36, 0.88],
    cameraPosition: [-0.25, 1.18, 3.05],
  },
  latticeCube: {
    id: "latticeCube",
    label: "Estructura Modular Escalable",
    category: "METODOLOGÍA",
    description:
      "Sistemas diseñados por fases claras para evolucionar con el crecimiento de cada empresa.",
    sectionHref: "#capacidades",
    focusTarget: [2.58, 1.16, -0.58],
    cameraPosition: [3.85, 1.85, 2.25],
  },
};
