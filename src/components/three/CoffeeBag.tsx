interface CoffeeBagProps {
  position?: [number, number, number];
  scale?: number;
}

/** A standing kraft coffee bag with a gold label and folded twine-tied top. */
export function CoffeeBag({ position = [0, 0, 0], scale = 1 }: CoffeeBagProps) {
  return (
    <group position={position} scale={scale}>
      <mesh castShadow receiveShadow position={[0, 0.35, 0]}>
        <boxGeometry args={[0.6, 0.7, 0.28]} />
        <meshStandardMaterial color="#8a5a34" roughness={0.85} />
      </mesh>
      {/* folded top */}
      <mesh castShadow position={[0, 0.74, 0]} rotation={[0, 0, 0.08]}>
        <boxGeometry args={[0.62, 0.1, 0.06]} />
        <meshStandardMaterial color="#6e4527" roughness={0.85} />
      </mesh>
      {/* twine */}
      <mesh position={[0, 0.68, 0]}>
        <torusGeometry args={[0.3, 0.012, 8, 24]} />
        <meshStandardMaterial color="#e6a936" roughness={0.5} metalness={0.4} />
      </mesh>
      {/* label */}
      <mesh position={[0, 0.35, 0.145]}>
        <planeGeometry args={[0.4, 0.3]} />
        <meshStandardMaterial
          color="#e6a936"
          roughness={0.35}
          metalness={0.4}
          emissive="#e6a936"
          emissiveIntensity={0.45}
        />
      </mesh>
    </group>
  );
}
