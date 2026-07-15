import { useRef, type ReactNode } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface ParallaxGroupProps {
  children: ReactNode;
  strength?: number;
  position?: [number, number, number];
}

/** Tilts its contents toward the cursor — cheap interactivity layered on top of any scene. */
export function ParallaxGroup({
  children,
  strength = 0.15,
  position = [0, 0, 0],
}: ParallaxGroupProps) {
  const group = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!group.current) return;
    const targetX = -state.pointer.y * strength;
    const targetY = state.pointer.x * strength;
    group.current.rotation.x = THREE.MathUtils.damp(
      group.current.rotation.x,
      targetX,
      4,
      delta,
    );
    group.current.rotation.y = THREE.MathUtils.damp(
      group.current.rotation.y,
      targetY,
      4,
      delta,
    );
  });

  return (
    <group ref={group} position={position}>
      {children}
    </group>
  );
}
