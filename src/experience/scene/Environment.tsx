"use client";

import { ContactShadows } from "@react-three/drei";
import { experienceColors } from "@/experience/config";

export function Environment() {
  return (
    <group>
      <color attach="background" args={[experienceColors.sand]} />
      <fog attach="fog" args={[experienceColors.sand, 12, 30]} />

      {/* Soft studio floor — slightly deeper sand so platform shadows read */}
      <mesh receiveShadow position={[0, -0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[18, 64]} />
        <meshStandardMaterial color={experienceColors.sandDeep} roughness={0.94} metalness={0} />
      </mesh>

      <mesh receiveShadow position={[0, 4.2, -7.5]}>
        <planeGeometry args={[28, 14]} />
        <meshStandardMaterial color={experienceColors.sand} roughness={0.98} metalness={0} />
      </mesh>

      <ContactShadows
        position={[0, 0.01, 0]}
        opacity={0.42}
        scale={14}
        blur={2.4}
        far={6}
        color="#6b5f52"
      />
    </group>
  );
}
