"use client";

import { RoundedBox } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import type { Group, Mesh } from "three";
import { InteractiveObject } from "@/experience/assets/InteractiveObject";
import { experienceColors, experienceMaterials } from "@/experience/config";
import { useExperienceStore } from "@/experience/store";

const VOXEL_OFFSETS: Array<[number, number, number]> = [
  [-1, -1, -1], [0, -1, -1], [1, -1, -1],
  [-1, -1, 0],               [1, -1, 0],
  [-1, -1, 1],  [0, -1, 1],  [1, -1, 1],
  [-1, 0, -1],               [1, 0, -1],
  [-1, 0, 1],   [0, 0, 1],
  [-1, 1, -1],  [0, 1, -1],
  [0, 1, 0],    [1, 1, 0],
  [-1, 1, 1],   [1, 1, 1],
];

const LATTICE_NODES: Array<[number, number, number]> = [];
for (const x of [-1, 0, 1]) {
  for (const y of [-1, 0, 1]) {
    for (const z of [-1, 0, 1]) {
      if (Math.abs(x) + Math.abs(y) + Math.abs(z) >= 2) {
        LATTICE_NODES.push([x * 0.14, y * 0.14, z * 0.14]);
      }
    }
  }
}

export function GeometricSculptures() {
  const reducedMotion = useExperienceStore((state) => state.reducedMotion);
  const qualityTier = useExperienceStore((state) => state.qualityTier);

  const floatCubeRef = useRef<Mesh>(null);
  const latticeRef = useRef<Group>(null);
  const clusterRef = useRef<Group>(null);
  const ringLeftRef = useRef<Mesh>(null);
  const ringRightRef = useRef<Mesh>(null);
  const sphereLeftRef = useRef<Mesh>(null);
  const sphereTopRef = useRef<Mesh>(null);

  const latticeBars = useMemo(() => {
    const bars: Array<{ pos: [number, number, number]; rot: [number, number, number] }> = [];
    const span = 0.14;
    for (const a of [-span, 0, span]) {
      for (const b of [-span, 0, span]) {
        bars.push({ pos: [0, a, b], rot: [0, 0, Math.PI / 2] });
        bars.push({ pos: [a, 0, b], rot: [0, 0, 0] });
        bars.push({ pos: [a, b, 0], rot: [Math.PI / 2, 0, 0] });
      }
    }
    return bars;
  }, []);

  useFrame(({ clock }) => {
    if (reducedMotion) return;
    const t = clock.getElapsedTime();

    if (floatCubeRef.current) {
      floatCubeRef.current.position.y = 2.18 + Math.sin(t * 0.9) * 0.05;
      floatCubeRef.current.rotation.y = 0.4 + t * 0.18;
      floatCubeRef.current.rotation.x = 0.25 + Math.sin(t * 0.5) * 0.1;
    }
    if (latticeRef.current) {
      latticeRef.current.position.y = 1.24 + Math.sin(t * 0.8 + 1.2) * 0.04;
      latticeRef.current.rotation.y = 0.35 + t * 0.14;
    }
    if (clusterRef.current) {
      clusterRef.current.position.y = 1.15 + Math.sin(t * 0.75 + 2.1) * 0.045;
      clusterRef.current.rotation.y = -0.35 + Math.sin(t * 0.4) * 0.12;
    }
    if (ringLeftRef.current) {
      ringLeftRef.current.position.y = 0.76 + Math.sin(t * 0.95 + 0.6) * 0.04;
      ringLeftRef.current.rotation.y = 0.65 + Math.sin(t * 0.55) * 0.22;
    }
    if (ringRightRef.current) {
      ringRightRef.current.position.y = 1.82 + Math.sin(t * 0.85 + 2.4) * 0.04;
      ringRightRef.current.rotation.y = -0.55 + Math.cos(t * 0.5) * 0.22;
    }
    if (sphereLeftRef.current) {
      sphereLeftRef.current.position.y = 1.72 + Math.sin(t * 1.05 + 1.0) * 0.035;
    }
    if (sphereTopRef.current) {
      sphereTopRef.current.position.y = 2.08 + Math.sin(t * 1.1 + 2.2) * 0.035;
    }
  });

  const glassProps =
    qualityTier === "high"
      ? experienceMaterials.crystalGlass
      : {
          color: "#FAF8F4",
          roughness: 0.12,
          metalness: 0.05,
          transparent: true,
          opacity: 0.52,
        };

  return (
    <group>
      {/* Crystal Glass Cube resting on left low platform (y = 0.24) */}
      <InteractiveObject id="crystalCube" labelOffset={[-1.66, 0.82, 0.88]}>
        <RoundedBox
          args={[0.38, 0.38, 0.38]}
          radius={0.018}
          smoothness={2}
          castShadow
          position={[-1.66, 0.43, 0.88]}
          rotation={[0, 0.28, 0]}
        >
          <meshPhysicalMaterial {...glassProps} />
        </RoundedBox>
      </InteractiveObject>

      {/* 3x3 Voxel Metallic Cube resting on left low platform */}
      <group position={[-1.12, 0.34, 1.12]} rotation={[0, -0.22, 0]}>
        {VOXEL_OFFSETS.map(([vx, vy, vz], idx) => (
          <mesh
            key={idx}
            castShadow
            position={[vx * 0.066, vy * 0.066, vz * 0.066]}
          >
            <boxGeometry args={[0.058, 0.058, 0.058]} />
            <meshStandardMaterial {...experienceMaterials.brushedSteel} />
          </mesh>
        ))}
      </group>

      {/* Floating Crystal Cube upper-center */}
      <RoundedBox
        ref={floatCubeRef}
        args={[0.26, 0.26, 0.26]}
        radius={0.016}
        smoothness={2}
        position={[0.85, 2.18, -0.45]}
        rotation={[0.25, 0.4, 0.12]}
      >
        <meshPhysicalMaterial {...glassProps} />
      </RoundedBox>

      {/* Metallic Lattice Cube floating above rear-right pedestal */}
      <InteractiveObject id="latticeCube" labelOffset={[2.48, 1.72, -0.58]}>
        <group ref={latticeRef} position={[2.48, 1.24, -0.58]} rotation={[0.18, 0.35, 0]}>
          {latticeBars.map((bar, idx) => (
            <mesh key={`bar-${idx}`} castShadow position={bar.pos} rotation={bar.rot}>
              <cylinderGeometry args={[0.008, 0.008, 0.28, 8]} />
              <meshStandardMaterial {...experienceMaterials.brushedSteel} />
            </mesh>
          ))}
          {LATTICE_NODES.map((pos, idx) => (
            <mesh key={`node-${idx}`} castShadow position={pos}>
              <boxGeometry args={[0.036, 0.036, 0.036]} />
              <meshStandardMaterial {...experienceMaterials.brushedSteel} />
            </mesh>
          ))}
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[0.065, 0.065, 0.065]} />
            <meshStandardMaterial {...experienceMaterials.violetAccent} />
          </mesh>
        </group>
      </InteractiveObject>

      {/* Modular Beige Block Cluster floating mid-left */}
      <group ref={clusterRef} position={[-2.28, 1.15, 0.35]} rotation={[0.15, -0.35, 0.08]}>
        <mesh>
          <boxGeometry args={[0.11, 0.11, 0.11]} />
          <meshStandardMaterial {...experienceMaterials.violetAccent} />
        </mesh>
        {(
          [
            [-0.24, 0.12, 0.04, 0.16],
            [0.24, 0.16, -0.05, 0.18],
            [-0.18, -0.18, 0.12, 0.15],
            [0.2, -0.16, 0.14, 0.16],
            [0.02, 0.25, -0.14, 0.14],
          ] as Array<[number, number, number, number]>
        ).map(([bx, by, bz, s], idx) => (
          <group key={idx}>
            <mesh castShadow position={[bx, by, bz]}>
              <boxGeometry args={[s, s, s]} />
              <meshStandardMaterial
                color={experienceColors.platform}
                roughness={0.82}
                metalness={0.05}
              />
            </mesh>
            <mesh position={[bx * 0.5, by * 0.5, bz * 0.5]}>
              <boxGeometry args={[0.014, 0.014, 0.014]} />
              <meshStandardMaterial {...experienceMaterials.graphiteMatte} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Brushed Steel Spheres */}
      <mesh ref={sphereLeftRef} castShadow position={[-2.36, 1.72, -0.18]}>
        <sphereGeometry args={[0.105, 28, 28]} />
        <meshStandardMaterial {...experienceMaterials.brushedSteel} />
      </mesh>

      <mesh ref={sphereTopRef} castShadow position={[1.32, 2.08, -0.62]}>
        <sphereGeometry args={[0.072, 24, 24]} />
        <meshStandardMaterial {...experienceMaterials.brushedSteel} />
      </mesh>

      <mesh castShadow position={[1.48, 0.13, 1.44]}>
        <sphereGeometry args={[0.12, 28, 28]} />
        <meshStandardMaterial {...experienceMaterials.brushedSteel} />
      </mesh>

      {/* Brushed Steel Torus Rings */}
      <mesh
        ref={ringLeftRef}
        castShadow
        position={[-2.22, 0.76, 0.84]}
        rotation={[0.25, 0.65, 0]}
      >
        <torusGeometry args={[0.125, 0.028, 18, 42]} />
        <meshStandardMaterial {...experienceMaterials.brushedSteel} />
      </mesh>

      <mesh
        ref={ringRightRef}
        castShadow
        position={[2.86, 1.82, -0.76]}
        rotation={[0.3, -0.55, 0.15]}
      >
        <torusGeometry args={[0.12, 0.026, 18, 42]} />
        <meshStandardMaterial {...experienceMaterials.brushedSteel} />
      </mesh>
    </group>
  );
}
