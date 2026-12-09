"use client";

import { Html } from "@react-three/drei";
import { type ThreeEvent, useFrame } from "@react-three/fiber";
import { type ReactNode, useEffect, useRef } from "react";
import * as THREE from "three";
import { interactiveAssetsCatalog } from "@/experience/config";
import { useExperienceStore } from "@/experience/store";

type InteractiveObjectProps = {
  id: string;
  children: ReactNode;
  labelOffset?: [number, number, number];
  liftAmount?: number;
  hoverScale?: number;
};

export function InteractiveObject({
  id,
  children,
  labelOffset = [0, 0.75, 0],
  liftAmount = 0.055,
  hoverScale = 1.035,
}: InteractiveObjectProps) {
  const groupRef = useRef<THREE.Group>(null);

  const hoveredObjectId = useExperienceStore((state) => state.hoveredObjectId);
  const selectedObjectId = useExperienceStore((state) => state.selectedObjectId);
  const reducedMotion = useExperienceStore((state) => state.reducedMotion);
  const setHoveredObjectId = useExperienceStore((state) => state.setHoveredObjectId);
  const setSelectedObjectId = useExperienceStore((state) => state.setSelectedObjectId);

  const isHovered = hoveredObjectId === id;
  const isSelected = selectedObjectId === id;
  const meta = interactiveAssetsCatalog[id];

  useEffect(() => {
    return () => {
      if (useExperienceStore.getState().hoveredObjectId === id) {
        useExperienceStore.getState().setHoveredObjectId(null);
      }
      if (typeof document !== "undefined") {
        document.body.style.cursor = "auto";
      }
    };
  }, [id]);

  useFrame((_, delta) => {
    const group = groupRef.current;
    if (!group) return;

    const targetY = isSelected ? liftAmount * 1.25 : isHovered ? liftAmount : 0;
    const targetScale = isSelected ? hoverScale + 0.015 : isHovered ? hoverScale : 1;

    if (reducedMotion) {
      group.position.y = targetY;
      group.scale.setScalar(targetScale);
      return;
    }

    group.position.y = THREE.MathUtils.damp(group.position.y, targetY, 9, delta);
    const nextScale = THREE.MathUtils.damp(group.scale.x, targetScale, 9, delta);
    group.scale.setScalar(nextScale);
  });

  function handlePointerOver(event: ThreeEvent<PointerEvent>) {
    event.stopPropagation();
    setHoveredObjectId(id);
    if (typeof document !== "undefined") {
      document.body.style.cursor = "pointer";
    }
  }

  function handlePointerOut(event: ThreeEvent<PointerEvent>) {
    event.stopPropagation();
    if (useExperienceStore.getState().hoveredObjectId === id) {
      setHoveredObjectId(null);
    }
    if (typeof document !== "undefined") {
      document.body.style.cursor = "auto";
    }
  }

  function handleClick(event: ThreeEvent<MouseEvent>) {
    event.stopPropagation();
    const current = useExperienceStore.getState().selectedObjectId;
    setSelectedObjectId(current === id ? null : id);
  }

  return (
    <group
      ref={groupRef}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
      onClick={handleClick}
    >
      {children}
      {isHovered && !isSelected && meta ? (
        <Html
          position={labelOffset}
          center
          distanceFactor={6}
          zIndexRange={[20, 0]}
          style={{ pointerEvents: "none" }}
        >
          <div className="whitespace-nowrap rounded-full border border-white/80 bg-ivory/95 px-3 py-1 text-[11px] font-medium text-graphite shadow-lg backdrop-blur-md">
            <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-deep-violet" />
            {meta.label}
          </div>
        </Html>
      ) : null}
    </group>
  );
}
