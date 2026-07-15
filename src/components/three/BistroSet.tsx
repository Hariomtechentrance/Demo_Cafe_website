const wood = (
  <meshStandardMaterial color="#241a10" roughness={0.55} metalness={0.1} />
);
const metal = (
  <meshStandardMaterial color="#0f0f0f" metalness={0.7} roughness={0.35} />
);

function Chair({ position, rotation = 0 }: { position: [number, number, number]; rotation?: number }) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <mesh castShadow position={[0, 0.46, 0]}>
        <cylinderGeometry args={[0.24, 0.24, 0.04, 24]} />
        {wood}
      </mesh>
      <mesh castShadow position={[0, 0.75, -0.22]}>
        <torusGeometry args={[0.24, 0.025, 8, 24, Math.PI]} />
        {metal}
      </mesh>
      <mesh position={[0, 0.24, 0]}>
        <cylinderGeometry args={[0.03, 0.03, 0.45, 8]} />
        {metal}
      </mesh>
      {[0, 1, 2, 3].map((i) => {
        const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
        return (
          <mesh key={i} position={[Math.cos(a) * 0.16, 0.03, Math.sin(a) * 0.16]}>
            <cylinderGeometry args={[0.015, 0.015, 0.06, 6]} />
            {metal}
          </mesh>
        );
      })}
    </group>
  );
}

interface BistroSetProps {
  position?: [number, number, number];
}

/** A small round cafe table with two chairs — procedural, no imported assets. */
export function BistroSet({ position = [0, -1, 0] }: BistroSetProps) {
  return (
    <group position={position}>
      {/* table */}
      <mesh castShadow receiveShadow position={[0, 0.75, 0]}>
        <cylinderGeometry args={[0.55, 0.55, 0.05, 48]} />
        {wood}
      </mesh>
      <mesh position={[0, 0.4, 0]}>
        <cylinderGeometry args={[0.04, 0.04, 0.7, 12]} />
        {metal}
      </mesh>
      <mesh position={[0, 0.05, 0]} receiveShadow>
        <cylinderGeometry args={[0.32, 0.32, 0.03, 32]} />
        {metal}
      </mesh>
      {/* gold rim accent on tabletop edge */}
      <mesh position={[0, 0.775, 0]}>
        <torusGeometry args={[0.55, 0.012, 8, 48]} />
        <meshStandardMaterial
          color="#e6a936"
          metalness={0.9}
          roughness={0.2}
          emissive="#e6a936"
          emissiveIntensity={0.55}
        />
      </mesh>

      <Chair position={[0.95, 0, 0.15]} rotation={-Math.PI / 2.4} />
      <Chair position={[-0.95, 0, -0.15]} rotation={Math.PI / 1.7} />
    </group>
  );
}
