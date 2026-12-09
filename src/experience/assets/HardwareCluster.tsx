"use client";

import { RoundedBox } from "@react-three/drei";
import { useEffect, useMemo } from "react";
import { InteractiveObject } from "@/experience/assets/InteractiveObject";
import { experienceColors, experienceMaterials } from "@/experience/config";
import {
  createLaptopTexture,
  createMonitorTexture,
} from "@/experience/textures/screenTextures";

export function HardwareCluster() {
  const monitorTexture = useMemo(() => createMonitorTexture(), []);
  const laptopTexture = useMemo(() => createLaptopTexture(), []);

  useEffect(() => {
    return () => {
      monitorTexture.dispose();
      laptopTexture.dispose();
    };
  }, [monitorTexture, laptopTexture]);

  return (
    <group>
      {/* Curved / Ultrawide Studio Monitor on main platform (y = 0.67) */}
      <InteractiveObject id="monitor" labelOffset={[-0.42, 1.92, -0.22]} liftAmount={0.045}>
        <group position={[-0.42, 0.67, -0.22]} rotation={[0, 0.14, 0]}>
        {/* Y-shaped stand feet */}
        <mesh castShadow receiveShadow position={[-0.16, 0.014, 0.09]} rotation={[0, 0.55, 0]}>
          <boxGeometry args={[0.38, 0.022, 0.045]} />
          <meshStandardMaterial {...experienceMaterials.graphiteMatte} />
        </mesh>
        <mesh castShadow receiveShadow position={[0.16, 0.014, 0.09]} rotation={[0, -0.55, 0]}>
          <boxGeometry args={[0.38, 0.022, 0.045]} />
          <meshStandardMaterial {...experienceMaterials.graphiteMatte} />
        </mesh>
        <mesh castShadow receiveShadow position={[0, 0.014, -0.06]}>
          <boxGeometry args={[0.12, 0.025, 0.18]} />
          <meshStandardMaterial {...experienceMaterials.graphiteMatte} />
        </mesh>
        {/* Neck column */}
        <mesh castShadow position={[0, 0.34, -0.08]} rotation={[-0.08, 0, 0]}>
          <boxGeometry args={[0.075, 0.66, 0.055]} />
          <meshStandardMaterial {...experienceMaterials.graphiteMatte} />
        </mesh>
        {/* Display housing */}
        <group position={[0, 0.68, 0]}>
          <RoundedBox args={[1.64, 0.9, 0.048]} radius={0.016} smoothness={2} castShadow>
            <meshStandardMaterial {...experienceMaterials.graphiteMatte} />
          </RoundedBox>
          {/* Screen plane */}
          <mesh position={[0, 0, 0.026]}>
            <planeGeometry args={[1.56, 0.82]} />
            <meshStandardMaterial
              map={monitorTexture}
              emissiveMap={monitorTexture}
              emissive="#FFFFFF"
              emissiveIntensity={0.42}
              roughness={0.22}
              metalness={0.05}
            />
          </mesh>
        </group>
        </group>
      </InteractiveObject>

      {/* Mechanical Keyboard */}
      <group position={[-0.22, 0.67, 0.36]} rotation={[0.04, 0.12, 0]}>
        <RoundedBox args={[0.88, 0.036, 0.3]} radius={0.01} smoothness={2} castShadow receiveShadow>
          <meshStandardMaterial {...experienceMaterials.graphiteMatte} />
        </RoundedBox>
        {[0, 1, 2, 3].map((row) => (
          <mesh key={row} castShadow position={[0, 0.024, -0.09 + row * 0.06]}>
            <boxGeometry args={[0.8, 0.016, 0.042]} />
            <meshStandardMaterial color="#2E2E38" roughness={0.48} metalness={0.2} />
          </mesh>
        ))}
        {/* Subtle violet backlight strip */}
        <mesh position={[0, 0.015, 0.135]}>
          <boxGeometry args={[0.82, 0.008, 0.008]} />
          <meshStandardMaterial
            color={experienceColors.deepViolet}
            emissive={experienceColors.deepViolet}
            emissiveIntensity={0.75}
          />
        </mesh>
      </group>

      {/* Wireless Mouse */}
      <group position={[0.48, 0.67, 0.35]} rotation={[0, -0.14, 0]}>
        <RoundedBox args={[0.13, 0.048, 0.22]} radius={0.022} smoothness={3} castShadow receiveShadow position={[0, 0.024, 0]}>
          <meshStandardMaterial {...experienceMaterials.graphiteMatte} />
        </RoundedBox>
        <mesh position={[0, 0.05, -0.05]}>
          <boxGeometry args={[0.016, 0.01, 0.04]} />
          <meshStandardMaterial color={experienceColors.metalChrome} roughness={0.3} metalness={0.8} />
        </mesh>
      </group>

      {/* Workstation PC Tower with tempered glass & violet interior glow */}
      <InteractiveObject id="workstation" labelOffset={[1.15, 1.78, -0.16]} liftAmount={0.045}>
        <group position={[1.15, 0.67, -0.16]} rotation={[0, -0.32, 0]}>
        {/* Main chassis */}
        <RoundedBox args={[0.44, 0.92, 0.78]} radius={0.018} smoothness={2} castShadow receiveShadow position={[0, 0.46, 0]}>
          <meshStandardMaterial {...experienceMaterials.graphiteMatte} />
        </RoundedBox>

        {/* Interior recessed cavity + components visible on left side */}
        <mesh position={[-0.17, 0.48, 0.02]}>
          <boxGeometry args={[0.12, 0.72, 0.62]} />
          <meshStandardMaterial color="#121218" roughness={0.6} metalness={0.3} />
        </mesh>

        {/* GPU horizontal bar */}
        <mesh position={[-0.18, 0.42, 0.02]}>
          <boxGeometry args={[0.1, 0.075, 0.44]} />
          <meshStandardMaterial color="#2C2C38" roughness={0.35} metalness={0.6} />
        </mesh>

        {/* Liquid cooler pump ring */}
        <mesh position={[-0.18, 0.58, -0.02]} rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[0.065, 0.012, 12, 28]} />
          <meshStandardMaterial
            color={experienceColors.deepViolet}
            emissive={experienceColors.deepViolet}
            emissiveIntensity={1.2}
          />
        </mesh>

        {/* Rear exhaust fan ring */}
        <mesh position={[-0.18, 0.66, -0.22]} rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[0.08, 0.01, 10, 24]} />
          <meshStandardMaterial
            color={experienceColors.electricBlue}
            emissive={experienceColors.electricBlue}
            emissiveIntensity={0.8}
          />
        </mesh>

        {/* Tempered glass side cover */}
        <mesh position={[-0.224, 0.48, 0]}>
          <boxGeometry args={[0.012, 0.82, 0.7]} />
          <meshPhysicalMaterial
            color="#22202E"
            roughness={0.08}
            metalness={0.1}
            transparent
            opacity={0.42}
            reflectivity={0.9}
          />
        </mesh>
        </group>
      </InteractiveObject>

      {/* Space-gray Laptop on right platform (y = 0.36) */}
      <InteractiveObject id="laptop" labelOffset={[1.66, 1.18, 0.74]} liftAmount={0.045}>
        <group position={[1.66, 0.36, 0.74]} rotation={[0, -0.42, 0]}>
        {/* Unibody base */}
        <RoundedBox args={[0.86, 0.026, 0.58]} radius={0.01} smoothness={2} castShadow receiveShadow position={[0, 0.013, 0]}>
          <meshStandardMaterial {...experienceMaterials.aluminumSpaceGray} />
        </RoundedBox>
        {/* Keyboard well */}
        <mesh position={[0, 0.027, -0.06]}>
          <boxGeometry args={[0.72, 0.004, 0.24]} />
          <meshStandardMaterial color="#1C1C22" roughness={0.5} />
        </mesh>
        {/* Trackpad */}
        <mesh position={[0, 0.027, 0.16]}>
          <boxGeometry args={[0.28, 0.003, 0.16]} />
          <meshStandardMaterial color="#5A5B63" roughness={0.35} metalness={0.5} />
        </mesh>

        {/* Hinged screen lid */}
        <group position={[0, 0.026, -0.285]} rotation={[-0.28, 0, 0]}>
          <group position={[0, 0.28, 0]}>
            <RoundedBox args={[0.86, 0.56, 0.018]} radius={0.008} smoothness={2} castShadow>
              <meshStandardMaterial {...experienceMaterials.aluminumSpaceGray} />
            </RoundedBox>
            {/* Dark screen bezel */}
            <mesh position={[0, 0, 0.01]}>
              <planeGeometry args={[0.82, 0.52]} />
              <meshStandardMaterial color="#16161C" roughness={0.25} />
            </mesh>
            {/* Active display */}
            <mesh position={[0, 0, 0.012]}>
              <planeGeometry args={[0.78, 0.48]} />
              <meshStandardMaterial
                map={laptopTexture}
                emissiveMap={laptopTexture}
                emissive="#FFFFFF"
                emissiveIntensity={0.35}
                roughness={0.22}
              />
            </mesh>
          </group>
        </group>
        </group>
      </InteractiveObject>
    </group>
  );
}
