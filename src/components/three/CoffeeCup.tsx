import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface CoffeeCupProps {
  scale?: number;
  position?: [number, number, number];
  idleRotate?: boolean;
}

/** A procedurally-built espresso cup — no imported models, just primitives. */
export function CoffeeCup({
  scale = 1,
  position = [0, 0, 0],
  idleRotate = true,
}: CoffeeCupProps) {
  const group = useRef<THREE.Group>(null);

  const handleGeometry = useMemo(
    () => new THREE.TorusGeometry(0.34, 0.07, 16, 32, Math.PI * 1.4),
    [],
  );

  useFrame((_, delta) => {
    if (idleRotate && group.current) {
      group.current.rotation.y += delta * 0.25;
    }
  });

  return (
    <group ref={group} position={position} scale={scale}>
      {/* cup body */}
      <mesh castShadow receiveShadow position={[0, 0, 0]}>
        <cylinderGeometry args={[0.62, 0.5, 0.9, 48, 1, true]} />
        <meshStandardMaterial
          color="#181410"
          metalness={0.35}
          roughness={0.25}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* coffee surface */}
      <mesh position={[0, 0.42, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.6, 48]} />
        <meshStandardMaterial
          color="#2b1608"
          metalness={0.55}
          roughness={0.15}
          emissive="#3a1e0a"
          emissiveIntensity={0.15}
        />
      </mesh>

      {/* cup base / foot */}
      <mesh position={[0, -0.47, 0]}>
        <cylinderGeometry args={[0.34, 0.4, 0.12, 48]} />
        <meshStandardMaterial color="#181410" metalness={0.35} roughness={0.25} />
      </mesh>

      {/* handle */}
      <mesh
        geometry={handleGeometry}
        position={[0.78, -0.02, 0]}
        rotation={[0, 0, Math.PI * 0.32]}
        castShadow
      >
        <meshStandardMaterial color="#181410" metalness={0.35} roughness={0.25} />
      </mesh>

      {/* saucer */}
      <mesh position={[0, -0.62, 0]} receiveShadow>
        <cylinderGeometry args={[1.05, 1.05, 0.06, 64]} />
        <meshStandardMaterial color="#141210" metalness={0.4} roughness={0.3} />
      </mesh>
      <mesh position={[0, -0.585, 0]}>
        <torusGeometry args={[0.95, 0.02, 12, 64]} />
        <meshStandardMaterial
          color="#e6a936"
          metalness={0.9}
          roughness={0.2}
          emissive="#e6a936"
          emissiveIntensity={0.7}
        />
      </mesh>
    </group>
  );
}
