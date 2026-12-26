"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect, useMemo, useSyncExternalStore } from "react";
import {
  experienceCamera,
  experienceColors,
  experiencePerformance,
  type QualityTier,
} from "@/experience/config";
import { ExperienceFallback } from "@/experience/ExperienceFallback";
import { ExperienceScene } from "@/experience/ExperienceScene";
import { useExperienceStore } from "@/experience/store";

function supportsWebGL(): boolean {
  if (typeof document === "undefined") return true;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl"),
    );
  } catch {
    return false;
  }
}

const emptySubscribe = () => () => {};
let cachedWebGLSupport: boolean | null = null;

function getWebGLSnapshot(): boolean {
  if (cachedWebGLSupport === null) {
    cachedWebGLSupport = supportsWebGL();
  }
  return cachedWebGLSupport;
}

function subscribeMedia(query: string) {
  return (onStoreChange: () => void) => {
    if (typeof window === "undefined") return () => {};
    const media = window.matchMedia(query);
    media.addEventListener("change", onStoreChange);
    return () => media.removeEventListener("change", onStoreChange);
  };
}

function useMediaQuery(query: string): boolean {
  const subscribe = useMemo(() => subscribeMedia(query), [query]);
  return useSyncExternalStore(
    subscribe,
    () => (typeof window !== "undefined" ? window.matchMedia(query).matches : false),
    () => false,
  );
}

type ExperienceCanvasProps = {
  className?: string;
};

export function ExperienceCanvas({ className }: ExperienceCanvasProps) {
  const setReady = useExperienceStore((state) => state.setReady);
  const setReducedMotion = useExperienceStore((state) => state.setReducedMotion);
  const setQualityTier = useExperienceStore((state) => state.setQualityTier);
  const setSelectedObjectId = useExperienceStore((state) => state.setSelectedObjectId);
  const cameraMode = useExperienceStore((state) => state.cameraMode);

  const webgl = useSyncExternalStore(emptySubscribe, getWebGLSnapshot, () => true);
  const mobile = useMediaQuery("(max-width: 1023px)");
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  const qualityTier: QualityTier = reducedMotion
    ? "low"
    : mobile
      ? "balanced"
      : "high";

  useEffect(() => {
    setReducedMotion(reducedMotion);
    setQualityTier(qualityTier);
  }, [reducedMotion, qualityTier, setReducedMotion, setQualityTier]);

  const dpr = useMemo(
    () =>
      qualityTier === "low" || mobile
        ? experiencePerformance.dprMobile
        : experiencePerformance.dprDesktop,
    [mobile, qualityTier],
  );

  if (!webgl) {
    return (
      <div className={className}>
        <ExperienceFallback label="Vista arquitectónica 2D" />
      </div>
    );
  }

  return (
    <div className={className}>
      <Canvas
        className={
          cameraMode === "explore"
            ? "!h-full !w-full touch-none"
            : "!h-full !w-full touch-pan-y"
        }
        shadows={qualityTier === "low" ? false : "percentage"}
        dpr={[...dpr]}
        camera={{
          position: mobile ? [4.2, 2.7, 6.4] : [...experienceCamera.position],
          fov: mobile ? 40 : experienceCamera.fov,
          near: experienceCamera.near,
          far: experienceCamera.far,
        }}
        gl={{
          antialias: !mobile,
          alpha: false,
          powerPreference: "high-performance",
          stencil: false,
        }}
        onPointerMissed={() => setSelectedObjectId(null)}
        onCreated={({ gl, camera }) => {
          gl.setClearColor(experienceColors.warmBeige, 1);
          gl.toneMappingExposure = 1.05;
          camera.lookAt(...experienceCamera.lookAt);
          setReady(true);
        }}
      >
        <Suspense fallback={null}>
          <ExperienceScene />
        </Suspense>
      </Canvas>
    </div>
  );
}
