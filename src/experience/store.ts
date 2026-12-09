import { create } from "zustand";

export type CameraMode = "guided" | "explore";

type ExperienceState = {
  ready: boolean;
  reducedMotion: boolean;
  cameraMode: CameraMode;
  setReady: (ready: boolean) => void;
  setReducedMotion: (reduced: boolean) => void;
  setCameraMode: (mode: CameraMode) => void;
};

export const useExperienceStore = create<ExperienceState>((set) => ({
  ready: false,
  reducedMotion: false,
  cameraMode: "guided",
  setReady: (ready) => set({ ready }),
  setReducedMotion: (reducedMotion) => set({ reducedMotion }),
  setCameraMode: (cameraMode) => set({ cameraMode }),
}));
