import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";

interface LocationPinProps {
  position?: [number, number, number];
  scale?: number;
}

/** A gently bobbing map-pin marker built from a sphere + cone. */
export function LocationPin({ position = [0, 0, 0], scale = 1 }: LocationPinProps) {
  const group = useRef<Group>(null);

  useFrame((state) => {
    if (group.current) {
      group.current.position.y =
        position[1] + Math.sin(state.clock.elapsedTime * 1.4) * 0.12;
      group.current.rotation.y += 0.006;
    }
  });

  return (
    <group ref={group} position={position} scale={scale}>
      <mesh castShadow>
        <sphereGeometry args={[0.4, 32, 32]} />
        <meshStandardMaterial
          color="#e6a936"
          metalness={0.6}
          roughness={0.25}
          emissive="#e6a936"
          emissiveIntensity={0.75}
        />
      </mesh>
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.18, 24, 24]} />
        <meshStandardMaterial color="#0a0a0a" roughness={0.4} />
      </mesh>
      <mesh position={[0, -0.55, 0]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[0.4, 0.5, 32]} />
        <meshStandardMaterial
          color="#e6a936"
          metalness={0.6}
          roughness={0.25}
          emissive="#e6a936"
          emissiveIntensity={0.75}
        />
      </mesh>
    </group>
  );
}
