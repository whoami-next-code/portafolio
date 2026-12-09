"use client";

import { Environment as DreiEnvironment, Lightformer } from "@react-three/drei";
import { useLayoutEffect, useRef } from "react";
import type { DirectionalLight } from "three";
import { useExperienceStore } from "@/experience/store";

export function Lighting() {
  const keyLight = useRef<DirectionalLight>(null);
  const qualityTier = useExperienceStore((state) => state.qualityTier);

  useLayoutEffect(() => {
    const light = keyLight.current;
    if (!light) return;
    const mapRes = qualityTier === "high" ? 2048 : 1024;
    light.shadow.mapSize.set(mapRes, mapRes);
    light.shadow.camera.near = 0.5;
    light.shadow.camera.far = 28;
    light.shadow.camera.left = -7.5;
    light.shadow.camera.right = 7.5;
    light.shadow.camera.top = 7.5;
    light.shadow.camera.bottom = -7.5;
    light.shadow.bias = -0.00025;
    light.shadow.normalBias = 0.025;
    light.shadow.camera.updateProjectionMatrix();
  }, [qualityTier]);

  return (
    <>
      <ambientLight intensity={0.46} color="#FAF6F0" />
      <hemisphereLight args={["#FAF6F0", "#C9BCA8", 0.35]} />

      {/* Editorial key light from upper-left casting diagonal studio shadows */}
      <directionalLight
        ref={keyLight}
        castShadow
        position={[-4.8, 7.6, 4.4]}
        intensity={1.85}
        color="#FFF5EA"
      />

      {/* Soft warm bounce fill from front-right */}
      <directionalLight position={[4.5, 2.8, 5.2]} intensity={0.45} color="#F4F0E9" />

      {/* Subtle Deep Violet rim light separating dark graphite edges */}
      <directionalLight position={[4.2, 3.6, -3.8]} intensity={0.55} color="#A694E8" />

      {/* Procedural softbox reflections (no external HDRI fetch) */}
      <DreiEnvironment resolution={256} frames={1}>
        <group rotation={[-Math.PI / 4, 0, 0]}>
          <Lightformer
            form="rect"
            intensity={2.1}
            color="#FFF7EC"
            scale={[10, 4, 1]}
            position={[-3, 5, 2]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={1.1}
            color="#D9CEFF"
            scale={[6, 4, 1]}
            position={[5, 3, -3]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="ring"
            intensity={0.9}
            color="#F4F0E9"
            scale={6}
            position={[0, 6, 0]}
            rotation={[Math.PI / 2, 0, 0]}
          />
        </group>
      </DreiEnvironment>
    </>
  );
}
