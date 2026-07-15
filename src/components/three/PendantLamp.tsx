import * as THREE from "three";

interface PendantLampProps {
  position?: [number, number, number];
  cordLength?: number;
  lit?: boolean;
}

/** A hanging pendant lamp — cord, shade, glowing bulb, and an actual point light. */
export function PendantLamp({
  position = [0, 2, 0],
  cordLength = 1.2,
  lit = true,
}: PendantLampProps) {
  return (
    <group position={position}>
      <mesh position={[0, cordLength / 2, 0]}>
        <cylinderGeometry args={[0.008, 0.008, cordLength, 6]} />
        <meshStandardMaterial color="#0a0a0a" roughness={0.6} />
      </mesh>

      {/* shade */}
      <mesh position={[0, 0, 0]} castShadow>
        <coneGeometry args={[0.32, 0.28, 32, 1, true]} />
        <meshStandardMaterial
          color="#181410"
          metalness={0.6}
          roughness={0.3}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh position={[0, -0.12, 0]}>
        <torusGeometry args={[0.3, 0.012, 8, 32]} />
        <meshStandardMaterial
          color="#e6a936"
          metalness={0.9}
          roughness={0.2}
          emissive="#e6a936"
          emissiveIntensity={0.6}
        />
      </mesh>

      {/* bulb */}
      <mesh position={[0, -0.2, 0]}>
        <sphereGeometry args={[0.09, 16, 16]} />
        <meshStandardMaterial
          color="#ffdca3"
          emissive="#ffb347"
          emissiveIntensity={lit ? 2 : 0}
        />
      </mesh>

      {lit && (
        <pointLight
          position={[0, -0.25, 0]}
          intensity={2.2}
          color="#ffb347"
          distance={4.5}
          decay={2}
        />
      )}
    </group>
  );
}
