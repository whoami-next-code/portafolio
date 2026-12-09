"use client";

import { useLayoutEffect, useRef } from "react";
import type { DirectionalLight } from "three";

export function Lighting() {
  const keyLight = useRef<DirectionalLight>(null);

  useLayoutEffect(() => {
    const light = keyLight.current;
    if (!light) return;
    light.shadow.mapSize.set(2048, 2048);
    light.shadow.camera.near = 0.5;
    light.shadow.camera.far = 28;
    light.shadow.camera.left = -8;
    light.shadow.camera.right = 8;
    light.shadow.camera.top = 8;
    light.shadow.camera.bottom = -8;
    light.shadow.bias = -0.00025;
    light.shadow.normalBias = 0.02;
    light.shadow.camera.updateProjectionMatrix();
  }, []);

  return (
    <>
      <ambientLight intensity={0.42} color="#fff7ee" />
      <directionalLight
        ref={keyLight}
        castShadow
        position={[4.5, 7.5, 3.2]}
        intensity={1.75}
        color="#fff4e8"
      />
      <directionalLight position={[-3.5, 2.2, -2.4]} intensity={0.32} color="#c9b8ff" />
      <hemisphereLight args={["#f7f1e8", "#cfc4b4", 0.28]} />
    </>
  );
}
