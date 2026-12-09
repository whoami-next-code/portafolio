"use client";

import { FloatingPanels } from "@/experience/assets/FloatingPanels";
import { GeometricSculptures } from "@/experience/assets/GeometricSculptures";
import { HardwareCluster } from "@/experience/assets/HardwareCluster";
import { CameraController } from "@/experience/camera/CameraController";
import { Environment } from "@/experience/scene/Environment";
import { Lighting } from "@/experience/scene/Lighting";
import { Platforms } from "@/experience/scene/Platforms";

export function ExperienceScene() {
  return (
    <>
      <CameraController />
      <Environment />
      <Lighting />
      <group position={[0.15, -0.08, 0]}>
        <Platforms />
        <HardwareCluster />
        <FloatingPanels />
        <GeometricSculptures />
      </group>
    </>
  );
}
