import { create } from "zustand";
import type { QualityTier } from "@/experience/config";

export type CameraMode = "guided" | "explore";

type ExperienceState = {
  ready: boolean;
  reducedMotion: boolean;
  cameraMode: CameraMode;
  qualityTier: QualityTier;
  hoveredObjectId: string | null;
  selectedObjectId: string | null;
  activeSection: string;
  scrollProgress: number;
  resetCameraSignal: number;
  setReady: (ready: boolean) => void;
  setReducedMotion: (reduced: boolean) => void;
  setCameraMode: (mode: CameraMode) => void;
  setQualityTier: (tier: QualityTier) => void;
  setHoveredObjectId: (id: string | null) => void;
  setSelectedObjectId: (id: string | null) => void;
  setActiveSection: (section: string) => void;
  setScrollProgress: (progress: number) => void;
  triggerCameraReset: () => void;
};

export const useExperienceStore = create<ExperienceState>((set) => ({
  ready: false,
  reducedMotion: false,
  cameraMode: "guided",
  qualityTier: "high",
  hoveredObjectId: null,
  selectedObjectId: null,
  activeSection: "inicio",
  scrollProgress: 0,
  resetCameraSignal: 0,
  setReady: (ready) => set({ ready }),
  setReducedMotion: (reducedMotion) => set({ reducedMotion }),
  setCameraMode: (cameraMode) =>
    set((state) => ({
      cameraMode,
      selectedObjectId: cameraMode === "guided" ? null : state.selectedObjectId,
    })),
  setQualityTier: (qualityTier) => set({ qualityTier }),
  setHoveredObjectId: (hoveredObjectId) => set({ hoveredObjectId }),
  setSelectedObjectId: (selectedObjectId) => set({ selectedObjectId }),
  setActiveSection: (activeSection) => set({ activeSection }),
  setScrollProgress: (scrollProgress) => set({ scrollProgress }),
  triggerCameraReset: () =>
    set((state) => ({
      resetCameraSignal: state.resetCameraSignal + 1,
      selectedObjectId: null,
    })),
}));
