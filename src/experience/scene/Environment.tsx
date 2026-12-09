"use client";

import { ContactShadows } from "@react-three/drei";
import { useEffect, useMemo } from "react";
import * as THREE from "three";
import { experienceColors } from "@/experience/config";
import { useExperienceStore } from "@/experience/store";
import { createMineralStoneTexture } from "@/experience/textures/screenTextures";

function buildCycloramaGeometry(): THREE.BufferGeometry {
  // Smooth studio sweep: flat floor -> large fillet curve -> vertical backdrop wall
  const shape = new THREE.Shape();
  const floorDepth = 12;
  const backZ = -5.2;
  const radius = 3.8;
  const wallTop = 9.5;
  const thickness = 0.25;

  shape.moveTo(floorDepth, -thickness);
  shape.lineTo(backZ + radius, -thickness);
  shape.absarc(
    backZ + radius,
    radius,
    radius + thickness,
    -Math.PI / 2,
    Math.PI,
    true,
  );
  shape.lineTo(backZ - thickness, wallTop);
  shape.lineTo(backZ, wallTop);
  shape.lineTo(backZ, radius);
  shape.absarc(backZ + radius, radius, radius, Math.PI, -Math.PI / 2, false);
  shape.lineTo(floorDepth, 0);
  shape.closePath();

  const extrude = new THREE.ExtrudeGeometry(shape, {
    depth: 28,
    bevelEnabled: false,
    curveSegments: 36,
  });

  // Rotate so X is studio width (-14..14) and Z is floor depth
  extrude.translate(0, 0, -14);
  extrude.rotateY(-Math.PI / 2);
  extrude.computeVertexNormals();
  return extrude;
}

export function Environment() {
  const qualityTier = useExperienceStore((state) => state.qualityTier);
  const cycloramaGeometry = useMemo(() => buildCycloramaGeometry(), []);
  const stoneTexture = useMemo(() => createMineralStoneTexture(), []);

  useEffect(() => {
    return () => {
      cycloramaGeometry.dispose();
      stoneTexture.dispose();
    };
  }, [cycloramaGeometry, stoneTexture]);

  return (
    <group>
      <color attach="background" args={[experienceColors.warmBeige]} />
      <fog attach="fog" args={[experienceColors.warmBeige, 14, 34]} />

      <mesh geometry={cycloramaGeometry} receiveShadow position={[0, -0.02, 0]}>
        <meshStandardMaterial
          map={stoneTexture}
          color={experienceColors.cyclorama}
          roughness={0.95}
          metalness={0.01}
          envMapIntensity={0.28}
        />
      </mesh>

      {qualityTier !== "low" ? (
        <ContactShadows
          position={[0.2, 0.005, 0.2]}
          opacity={0.38}
          scale={13}
          blur={2.5}
          far={5}
          resolution={qualityTier === "high" ? 512 : 256}
          color={experienceColors.shadowTint}
        />
      ) : null}
    </group>
  );
}
