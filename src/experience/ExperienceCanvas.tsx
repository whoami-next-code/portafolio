"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect, useMemo, useState } from "react";
import {
  experienceCamera,
  experiencePerformance,
} from "@/experience/config";
import { ExperienceScene } from "@/experience/ExperienceScene";
import { useExperienceStore } from "@/experience/store";

function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      canvas.getContext("webgl2") || canvas.getContext("webgl") || canvas.getContext("experimental-webgl"),
    );
  } catch {
    return false;
  }
}

type ExperienceCanvasProps = {
  className?: string;
};

export function ExperienceCanvas({ className }: ExperienceCanvasProps) {
  const setReady = useExperienceStore((state) => state.setReady);
  const setReducedMotion = useExperienceStore((state) => state.setReducedMotion);
  const [webgl, setWebgl] = useState(true);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    setWebgl(supportsWebGL());
    const media = window.matchMedia("(max-width: 1023px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      setMobile(media.matches);
      setReducedMotion(reduced.matches);
    };
    sync();
    media.addEventListener("change", sync);
    reduced.addEventListener("change", sync);
    return () => {
      media.removeEventListener("change", sync);
      reduced.removeEventListener("change", sync);
    };
  }, [setReducedMotion]);

  const dpr = useMemo(
    () => (mobile ? experiencePerformance.dprMobile : experiencePerformance.dprDesktop),
    [mobile],
  );

  if (!webgl) {
    return (
      <div
        className={className}
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse at 60% 40%, rgba(100,81,164,0.08), transparent 55%), linear-gradient(160deg, #F5EDE1 0%, #E9E1D5 55%, #DDD4C6 100%)",
        }}
      />
    );
  }

  return (
    <div className={className} aria-hidden="true">
      <Canvas
        className="!h-full !w-full touch-none"
        shadows
        dpr={[...dpr]}
        camera={{
          position: [...experienceCamera.position],
          fov: experienceCamera.fov,
          near: experienceCamera.near,
          far: experienceCamera.far,
        }}
        gl={{
          antialias: !mobile,
          alpha: false,
          powerPreference: "high-performance",
          stencil: false,
        }}
        onCreated={({ gl, camera }) => {
          gl.setClearColor("#EFE7DB", 1);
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
