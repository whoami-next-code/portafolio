"use client";

import { useThree } from "@react-three/fiber";
import { useLayoutEffect } from "react";
import { experienceCamera } from "@/experience/config";
import { useExperienceStore } from "@/experience/store";

export function CameraController() {
  const camera = useThree((state) => state.camera);
  const cameraMode = useExperienceStore((state) => state.cameraMode);

  useLayoutEffect(() => {
    camera.position.set(...experienceCamera.position);
    camera.lookAt(...experienceCamera.lookAt);
    camera.updateProjectionMatrix();
  }, [camera, cameraMode]);

  return null;
}
