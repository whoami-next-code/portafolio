"use client";

import { RoundedBox } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import type { Group } from "three";
import { InteractiveObject } from "@/experience/assets/InteractiveObject";
import { experienceMaterials } from "@/experience/config";
import { useExperienceStore } from "@/experience/store";
import {
  createAiFlowPanelTexture,
  createAnalyticsPanelTexture,
  createCodePanelTexture,
} from "@/experience/textures/screenTextures";

type GlassWindowProps = {
  position: [number, number, number];
  rotation: [number, number, number];
  size: [number, number];
  texture: ReturnType<typeof createCodePanelTexture>;
  phase: number;
  amplitude?: number;
  darkFrame?: boolean;
};

function GlassWindow({
  position,
  rotation,
  size,
  texture,
  phase,
  amplitude = 0.045,
  darkFrame = false,
}: GlassWindowProps) {
  const groupRef = useRef<Group>(null);
  const reducedMotion = useExperienceStore((state) => state.reducedMotion);
  const qualityTier = useExperienceStore((state) => state.qualityTier);

  useFrame(({ clock }) => {
    const group = groupRef.current;
    if (!group || reducedMotion) return;
    const t = clock.getElapsedTime();
    group.position.y = position[1] + Math.sin(t * 0.85 + phase) * amplitude;
    group.rotation.x = rotation[0] + Math.cos(t * 0.6 + phase) * 0.015;
  });

  const [w, h] = size;

  return (
    <group ref={groupRef} position={position} rotation={rotation}>
      <RoundedBox args={[w, h, 0.032]} radius={0.03} smoothness={3} castShadow={qualityTier === "high"}>
        {qualityTier === "high" ? (
          <meshPhysicalMaterial
            {...experienceMaterials.frostedPanel}
            color={darkFrame ? "#2A2A36" : "#F4F0E9"}
          />
        ) : (
          <meshStandardMaterial
            color={darkFrame ? "#2A2A36" : "#F4F0E9"}
            transparent
            opacity={0.78}
            roughness={0.25}
          />
        )}
      </RoundedBox>
      <mesh position={[0, 0, 0.018]}>
        <planeGeometry args={[w - 0.045, h - 0.045]} />
        <meshStandardMaterial
          map={texture}
          emissiveMap={texture}
          emissive="#FFFFFF"
          emissiveIntensity={darkFrame ? 0.3 : 0.18}
          transparent
          opacity={0.94}
          roughness={0.2}
        />
      </mesh>
    </group>
  );
}

export function FloatingPanels() {
  const codeTex = useMemo(() => createCodePanelTexture(), []);
  const analyticsTex = useMemo(() => createAnalyticsPanelTexture(), []);
  const aiFlowTex = useMemo(() => createAiFlowPanelTexture(), []);

  useEffect(() => {
    return () => {
      codeTex.dispose();
      analyticsTex.dispose();
      aiFlowTex.dispose();
    };
  }, [codeTex, analyticsTex, aiFlowTex]);

  return (
    <group>
      {/* Code Panel — upper-left */}
      <InteractiveObject id="panelCode" labelOffset={[-1.58, 2.42, -0.68]}>
        <GlassWindow
          position={[-1.58, 1.82, -0.68]}
          rotation={[0.03, 0.24, 0]}
          size={[1.28, 0.86]}
          texture={codeTex}
          phase={0}
        />
      </InteractiveObject>

      {/* Analytics Dashboard Panel — upper-right */}
      <InteractiveObject id="panelAnalytics" labelOffset={[1.76, 2.55, -0.88]}>
        <GlassWindow
          position={[1.76, 1.96, -0.88]}
          rotation={[0.04, -0.26, 0]}
          size={[1.26, 0.84]}
          texture={analyticsTex}
          phase={1.8}
          darkFrame
        />
      </InteractiveObject>

      {/* AI Architecture Nodes Panel — foreground lower-right */}
      <InteractiveObject id="panelAiFlow" labelOffset={[0.42, 1.24, 1.28]}>
        <GlassWindow
          position={[0.42, 0.72, 1.28]}
          rotation={[-0.08, -0.22, 0]}
          size={[1.08, 0.72]}
          texture={aiFlowTex}
          phase={3.1}
          amplitude={0.035}
        />
      </InteractiveObject>
    </group>
  );
}
