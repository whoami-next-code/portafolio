"use client";

import { OrbitControls } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { type ComponentRef, useEffect, useRef } from "react";
import * as THREE from "three";
import {
  experienceCamera,
  interactiveAssetsCatalog,
} from "@/experience/config";
import { useExperienceStore } from "@/experience/store";

export function CameraController() {
  const size = useThree((state) => state.size);

  const cameraMode = useExperienceStore((state) => state.cameraMode);
  const selectedObjectId = useExperienceStore((state) => state.selectedObjectId);
  const reducedMotion = useExperienceStore((state) => state.reducedMotion);
  const resetCameraSignal = useExperienceStore((state) => state.resetCameraSignal);

  const controlsRef = useRef<ComponentRef<typeof OrbitControls>>(null);
  const lookAtTarget = useRef(new THREE.Vector3(...experienceCamera.lookAt));
  const desiredPos = useRef(new THREE.Vector3(...experienceCamera.position));
  const desiredLookAt = useRef(new THREE.Vector3(...experienceCamera.lookAt));
  const isResettingExplore = useRef(false);

  const isCompact = size.width < 640;

  useEffect(() => {
    if (resetCameraSignal === 0) return;
    isResettingExplore.current = true;
  }, [resetCameraSignal]);

  useEffect(() => {
    if (cameraMode === "explore" && controlsRef.current) {
      controlsRef.current.target.copy(lookAtTarget.current);
      controlsRef.current.update();
    }
  }, [cameraMode]);

  useFrame((state, delta) => {
    const activeCamera = state.camera;
    const pointer = state.pointer;

    const basePos: readonly [number, number, number] = isCompact
      ? [4.1, 2.65, 6.2]
      : experienceCamera.position;
    const baseLook: readonly [number, number, number] = isCompact
      ? [0.2, 0.65, 0]
      : experienceCamera.lookAt;

    if (cameraMode === "explore") {
      if (isResettingExplore.current && controlsRef.current) {
        desiredPos.current.set(basePos[0], basePos[1], basePos[2]);
        desiredLookAt.current.set(baseLook[0], baseLook[1], baseLook[2]);
        if (reducedMotion) {
          activeCamera.position.copy(desiredPos.current);
          controlsRef.current.target.copy(desiredLookAt.current);
          controlsRef.current.update();
          isResettingExplore.current = false;
        } else {
          activeCamera.position.set(
            THREE.MathUtils.damp(activeCamera.position.x, desiredPos.current.x, 5, delta),
            THREE.MathUtils.damp(activeCamera.position.y, desiredPos.current.y, 5, delta),
            THREE.MathUtils.damp(activeCamera.position.z, desiredPos.current.z, 5, delta),
          );
          const nextTarget = controlsRef.current.target;
          nextTarget.set(
            THREE.MathUtils.damp(nextTarget.x, desiredLookAt.current.x, 5, delta),
            THREE.MathUtils.damp(nextTarget.y, desiredLookAt.current.y, 5, delta),
            THREE.MathUtils.damp(nextTarget.z, desiredLookAt.current.z, 5, delta),
          );
          controlsRef.current.update();
          if (activeCamera.position.distanceTo(desiredPos.current) < 0.03) {
            isResettingExplore.current = false;
          }
        }
      }
      return;
    }

    const selectedAsset = selectedObjectId
      ? interactiveAssetsCatalog[selectedObjectId]
      : undefined;

    if (selectedAsset) {
      desiredPos.current.set(...selectedAsset.cameraPosition);
      desiredLookAt.current.set(...selectedAsset.focusTarget);
      if (isCompact) {
        desiredPos.current.z += 0.8;
      }
    } else {
      const rawProgress = useExperienceStore.getState().scrollProgress;
      const scrollPhase = reducedMotion
        ? 0
        : THREE.MathUtils.clamp(rawProgress / 0.28, 0, 1);
      const parallaxFactor = 1 - scrollPhase * 0.65;
      const parallaxX =
        reducedMotion || isCompact ? 0 : pointer.x * 0.28 * parallaxFactor;
      const parallaxY =
        reducedMotion || isCompact ? 0 : pointer.y * 0.14 * parallaxFactor;

      const sweepX = THREE.MathUtils.lerp(basePos[0], basePos[0] - 1.35, scrollPhase);
      const sweepY = THREE.MathUtils.lerp(basePos[1], basePos[1] + 0.55, scrollPhase);
      const sweepZ = THREE.MathUtils.lerp(basePos[2], basePos[2] - 0.95, scrollPhase);

      desiredPos.current.set(sweepX + parallaxX, sweepY + parallaxY, sweepZ);
      desiredLookAt.current.set(
        THREE.MathUtils.lerp(baseLook[0], baseLook[0] + 0.2, scrollPhase),
        THREE.MathUtils.lerp(baseLook[1], baseLook[1] + 0.18, scrollPhase),
        THREE.MathUtils.lerp(baseLook[2], baseLook[2] - 0.15, scrollPhase),
      );
    }

    if (reducedMotion) {
      activeCamera.position.copy(desiredPos.current);
      lookAtTarget.current.copy(desiredLookAt.current);
    } else {
      const speed = selectedAsset ? 4.5 : 3.2;
      activeCamera.position.set(
        THREE.MathUtils.damp(activeCamera.position.x, desiredPos.current.x, speed, delta),
        THREE.MathUtils.damp(activeCamera.position.y, desiredPos.current.y, speed, delta),
        THREE.MathUtils.damp(activeCamera.position.z, desiredPos.current.z, speed, delta),
      );
      lookAtTarget.current.set(
        THREE.MathUtils.damp(lookAtTarget.current.x, desiredLookAt.current.x, speed, delta),
        THREE.MathUtils.damp(lookAtTarget.current.y, desiredLookAt.current.y, speed, delta),
        THREE.MathUtils.damp(lookAtTarget.current.z, desiredLookAt.current.z, speed, delta),
      );
    }

    activeCamera.lookAt(lookAtTarget.current);
  });

  if (cameraMode !== "explore") {
    return null;
  }

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enablePan={false}
      enableDamping
      dampingFactor={experienceCamera.explore.dampingFactor}
      minDistance={experienceCamera.explore.minDistance}
      maxDistance={experienceCamera.explore.maxDistance}
      minPolarAngle={experienceCamera.explore.minPolarAngle}
      maxPolarAngle={experienceCamera.explore.maxPolarAngle}
      onStart={() => {
        isResettingExplore.current = false;
      }}
    />
  );
}
