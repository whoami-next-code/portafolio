"use client";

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
      <Platforms />
    </>
  );
}
