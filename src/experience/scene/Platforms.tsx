"use client";

import { RoundedBox } from "@react-three/drei";
import { useEffect, useMemo } from "react";
import type * as THREE from "three";
import { experienceMaterials } from "@/experience/config";
import { createMineralStoneTexture } from "@/experience/textures/screenTextures";

function ArchitecturalSlab({
  args,
  position,
  rotation,
  texture,
  radius = 0.025,
}: {
  args: [number, number, number];
  position: [number, number, number];
  rotation?: [number, number, number];
  texture: THREE.CanvasTexture;
  radius?: number;
}) {
  return (
    <RoundedBox
      args={args}
      radius={radius}
      smoothness={3}
      castShadow
      receiveShadow
      position={position}
      rotation={rotation}
    >
      <meshStandardMaterial
        map={texture}
        color={experienceMaterials.platformStone.color}
        roughness={experienceMaterials.platformStone.roughness}
        metalness={experienceMaterials.platformStone.metalness}
        envMapIntensity={experienceMaterials.platformStone.envMapIntensity}
      />
    </RoundedBox>
  );
}

export function Platforms() {
  const stoneTexture = useMemo(() => createMineralStoneTexture(), []);

  useEffect(() => {
    return () => {
      stoneTexture.dispose();
    };
  }, [stoneTexture]);

  return (
    <group position={[0, 0, 0]}>
      {/* Main central architectural platform */}
      <ArchitecturalSlab
        args={[3.75, 0.22, 1.82]}
        position={[0.05, 0.56, 0.02]}
        texture={stoneTexture}
      />

      {/* Displaced support pedestal beneath main platform */}
      <ArchitecturalSlab
        args={[0.92, 0.52, 0.92]}
        position={[1.18, 0.24, 0.05]}
        texture={stoneTexture}
        radius={0.02}
      />

      {/* Left low floating platform */}
      <ArchitecturalSlab
        args={[1.42, 0.16, 1.32]}
        position={[-1.48, 0.16, 0.92]}
        texture={stoneTexture}
      />

      {/* Right mid-low floating platform */}
      <ArchitecturalSlab
        args={[1.55, 0.16, 1.32]}
        position={[1.68, 0.28, 0.72]}
        texture={stoneTexture}
      />

      {/* Rear-right solid pedestal cube */}
      <ArchitecturalSlab
        args={[0.88, 0.92, 0.88]}
        position={[2.48, 0.45, -0.58]}
        texture={stoneTexture}
        radius={0.02}
      />
    </group>
  );
}
