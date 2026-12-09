"use client";

import { experienceColors } from "@/experience/config";

function MatteBlock({
  args,
  position,
  rotation,
}: {
  args: [number, number, number];
  position: [number, number, number];
  rotation?: [number, number, number];
}) {
  return (
    <mesh castShadow receiveShadow position={position} rotation={rotation}>
      <boxGeometry args={args} />
      <meshStandardMaterial
        color={experienceColors.platform}
        roughness={0.86}
        metalness={0.04}
        envMapIntensity={0.35}
      />
    </mesh>
  );
}

export function Platforms() {
  return (
    <group position={[0.15, -0.1, 0]}>
      {/* Main rectangular platform */}
      <MatteBlock args={[3.8, 0.26, 1.7]} position={[0.15, 0.62, 0.05]} />

      {/* Secondary floating platforms */}
      <MatteBlock args={[1.45, 0.2, 1.1]} position={[-1.85, 0.18, 1.25]} />
      <MatteBlock args={[1.65, 0.2, 1.15]} position={[1.95, 1.05, -0.55]} />

      {/* Vertical geometric block */}
      <MatteBlock args={[0.9, 1.45, 0.9]} position={[2.65, 0.85, 0.95]} />

      {/* Discrete violet accent volume */}
      <mesh castShadow position={[-0.95, 0.88, 0.35]}>
        <boxGeometry args={[0.32, 0.32, 0.32]} />
        <meshStandardMaterial
          color={experienceColors.violet}
          roughness={0.4}
          metalness={0.2}
        />
      </mesh>

      {/* Graphite detail slab */}
      <mesh castShadow position={[0.9, 0.84, -0.1]}>
        <boxGeometry args={[0.62, 0.1, 0.44]} />
        <meshStandardMaterial
          color={experienceColors.graphite}
          roughness={0.5}
          metalness={0.25}
        />
      </mesh>
    </group>
  );
}
