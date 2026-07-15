import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { SteamParticles } from "@/components/three/SteamParticles";

interface EspressoMachineProps {
  position?: [number, number, number];
  scale?: number;
}

/** A procedural single-group espresso machine — body, group-head, portafilter, gauge, wand. */
export function EspressoMachine({ position = [0, 0, 0], scale = 1 }: EspressoMachineProps) {
  const needle = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (needle.current) {
      needle.current.rotation.z =
        Math.sin(state.clock.elapsedTime * 0.8) * 0.3 - 0.2;
    }
  });

  const steel = (
    <meshStandardMaterial color="#151515" metalness={0.85} roughness={0.3} />
  );
  const gold = (
    <meshStandardMaterial
      color="#e6a936"
      metalness={0.9}
      roughness={0.2}
      emissive="#e6a936"
      emissiveIntensity={0.6}
    />
  );

  return (
    <group position={position} scale={scale}>
      {/* body */}
      <mesh castShadow position={[0, 0.5, 0]}>
        <boxGeometry args={[1.6, 1, 0.9]} />
        {steel}
      </mesh>

      {/* group head */}
      <mesh position={[-0.4, 0.05, 0.5]} castShadow>
        <cylinderGeometry args={[0.16, 0.16, 0.18, 24]} />
        {steel}
      </mesh>

      {/* portafilter handle */}
      <mesh position={[-0.4, -0.18, 0.72]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.05, 0.05, 0.4, 16]} />
        <meshStandardMaterial color="#181410" roughness={0.4} />
      </mesh>
      <mesh position={[-0.4, -0.05, 0.6]}>
        <cylinderGeometry args={[0.17, 0.17, 0.05, 24]} />
        {steel}
      </mesh>

      {/* pressure gauge */}
      <group position={[0.35, 0.65, 0.46]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.16, 0.16, 0.04, 32]} />
          {gold}
        </mesh>
        <mesh position={[0, 0, 0.025]} rotation={[Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.13, 32]} />
          <meshStandardMaterial color="#0a0a0a" roughness={0.5} />
        </mesh>
        <mesh ref={needle} position={[0, 0, 0.03]}>
          <boxGeometry args={[0.1, 0.012, 0.005]} />
          <meshStandardMaterial color="#ffd166" emissive="#ffd166" emissiveIntensity={0.9} />
        </mesh>
      </group>

      {/* steam wand */}
      <group position={[0.75, 0.55, 0.3]} rotation={[0, 0, -0.5]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.025, 0.025, 0.55, 12]} />
          {steel}
        </mesh>
      </group>
      <SteamParticles origin={[0.95, 0.3, 0.3]} spread={0.15} height={1.2} count={40} />

      {/* drip tray */}
      <mesh position={[-0.4, -0.42, 0.65]} receiveShadow>
        <boxGeometry args={[0.55, 0.04, 0.35]} />
        {gold}
      </mesh>

      {/* feet */}
      {[-0.65, 0.65].map((x) =>
        [-0.35, 0.35].map((z) => (
          <mesh key={`${x}-${z}`} position={[x, -0.02, z]}>
            <cylinderGeometry args={[0.05, 0.05, 0.04, 12]} />
            {steel}
          </mesh>
        )),
      )}
    </group>
  );
}
