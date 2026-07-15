import { useMemo } from "react";

interface PottedPlantProps {
  position?: [number, number, number];
  scale?: number;
}

/** A small procedural potted plant — terracotta pot + clustered leaf blobs. */
export function PottedPlant({ position = [0, 0, 0], scale = 1 }: PottedPlantProps) {
  const leaves = useMemo(
    () =>
      Array.from({ length: 9 }, (_, i) => {
        const angle = (i / 9) * Math.PI * 2 + Math.random() * 0.4;
        const height = 0.35 + Math.random() * 0.35;
        const radius = 0.08 + Math.random() * 0.1;
        return {
          position: [Math.cos(angle) * radius, height, Math.sin(angle) * radius] as [
            number,
            number,
            number,
          ],
          rotation: [Math.random() * 0.6, angle, Math.random() * 0.4] as [
            number,
            number,
            number,
          ],
          scale: 0.16 + Math.random() * 0.08,
        };
      }),
    [],
  );

  return (
    <group position={position} scale={scale}>
      {/* pot */}
      <mesh castShadow receiveShadow position={[0, 0.15, 0]}>
        <cylinderGeometry args={[0.22, 0.16, 0.3, 24]} />
        <meshStandardMaterial color="#5c2e1a" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.3, 0]}>
        <cylinderGeometry args={[0.23, 0.23, 0.03, 24]} />
        <meshStandardMaterial color="#3f1f12" roughness={0.8} />
      </mesh>

      {/* soil */}
      <mesh position={[0, 0.29, 0]}>
        <cylinderGeometry args={[0.19, 0.19, 0.02, 24]} />
        <meshStandardMaterial color="#161009" roughness={1} />
      </mesh>

      {/* leaves */}
      {leaves.map((leaf, i) => (
        <mesh
          key={i}
          position={leaf.position}
          rotation={leaf.rotation}
          scale={leaf.scale}
          castShadow
        >
          <sphereGeometry args={[1, 8, 6]} />
          <meshStandardMaterial color={i % 2 === 0 ? "#1f3d1a" : "#274d20"} roughness={0.7} />
        </mesh>
      ))}
    </group>
  );
}
