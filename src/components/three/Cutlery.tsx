interface CutleryProps {
  position?: [number, number, number];
  scale?: number;
}

/** A crossed fork and knife resting on a plate — procedural, gold-toned. */
export function Cutlery({ position = [0, 0, 0], scale = 1 }: CutleryProps) {
  const gold = (
    <meshStandardMaterial
      color="#e6a936"
      metalness={0.9}
      roughness={0.2}
      emissive="#e6a936"
      emissiveIntensity={0.5}
    />
  );

  return (
    <group position={position} scale={scale}>
      {/* plate */}
      <mesh receiveShadow position={[0, 0, 0]}>
        <cylinderGeometry args={[0.85, 0.85, 0.04, 48]} />
        <meshStandardMaterial color="#161310" roughness={0.35} metalness={0.3} />
      </mesh>
      <mesh position={[0, 0.021, 0]}>
        <torusGeometry args={[0.78, 0.008, 8, 48]} />
        {gold}
      </mesh>

      {/* fork */}
      <group position={[-0.35, 0.03, 0]} rotation={[0, 0, 0.35]}>
        <mesh castShadow>
          <boxGeometry args={[0.05, 0.02, 0.9]} />
          {gold}
        </mesh>
        {[-0.06, -0.02, 0.02, 0.06].map((x) => (
          <mesh key={x} position={[x, 0, 0.5]} castShadow>
            <boxGeometry args={[0.018, 0.02, 0.25]} />
            {gold}
          </mesh>
        ))}
      </group>

      {/* knife */}
      <group position={[0.35, 0.03, 0]} rotation={[0, 0, -0.35]}>
        <mesh castShadow>
          <boxGeometry args={[0.05, 0.02, 0.6]} />
          {gold}
        </mesh>
        <mesh position={[0, 0.005, 0.45]} castShadow>
          <boxGeometry args={[0.1, 0.012, 0.4]} />
          {gold}
        </mesh>
      </group>
    </group>
  );
}
