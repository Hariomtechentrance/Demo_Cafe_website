import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import type { MeshStandardMaterial } from "three";

interface NeonSignProps {
  text?: string;
  position?: [number, number, number];
  fontSize?: number;
  color?: string;
  flicker?: boolean;
}

/** A glowing 3D-text sign — reads as a neon/marquee sign once bloom picks up the emissive text. */
export function NeonSign({
  text = "OPEN",
  position = [0, 0, 0],
  fontSize = 0.6,
  color = "#35e0c8",
  flicker = true,
}: NeonSignProps) {
  const materialRef = useRef<MeshStandardMaterial>(null);

  useFrame((state) => {
    if (!materialRef.current || !flicker) return;
    materialRef.current.emissiveIntensity =
      2.2 + Math.sin(state.clock.elapsedTime * 6) * 0.2;
  });

  return (
    <Text
      position={position}
      fontSize={fontSize}
      letterSpacing={0.05}
      anchorX="center"
      anchorY="middle"
    >
      {text}
      <meshStandardMaterial
        ref={materialRef}
        color={color}
        emissive={color}
        emissiveIntensity={2.2}
        toneMapped={false}
      />
    </Text>
  );
}
