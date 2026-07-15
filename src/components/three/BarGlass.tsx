import * as THREE from "three";

interface BarGlassProps {
  position?: [number, number, number];
  scale?: number;
  liquidColor?: string;
}

/** A stemmed glass with liquid — reads as wine glass or craft cocktail for the bar/hotel vibe. */
export function BarGlass({
  position = [0, 0, 0],
  scale = 1,
  liquidColor = "#7a1f2b",
}: BarGlassProps) {
  return (
    <group position={position} scale={scale}>
      {/* bowl */}
      <mesh position={[0, 0.55, 0]} castShadow>
        <cylinderGeometry args={[0.34, 0.14, 0.55, 32, 1, true]} />
        <meshPhysicalMaterial
          color="#ffffff"
          transparent
          opacity={0.18}
          roughness={0.05}
          metalness={0}
          transmission={0.9}
          thickness={0.2}
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* liquid */}
      <mesh position={[0, 0.42, 0]}>
        <cylinderGeometry args={[0.25, 0.14, 0.28, 32]} />
        <meshStandardMaterial
          color={liquidColor}
          transparent
          opacity={0.85}
          roughness={0.2}
          emissive={liquidColor}
          emissiveIntensity={0.15}
        />
      </mesh>
      {/* stem */}
      <mesh position={[0, 0.18, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 0.4, 12]} />
        <meshStandardMaterial color="#e8e2d5" roughness={0.15} metalness={0.1} />
      </mesh>
      {/* base */}
      <mesh position={[0, -0.02, 0]}>
        <cylinderGeometry args={[0.16, 0.18, 0.03, 32]} />
        <meshStandardMaterial color="#e8e2d5" roughness={0.15} metalness={0.1} />
      </mesh>
    </group>
  );
}
