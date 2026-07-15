import { Suspense, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment } from "@react-three/drei";
import * as THREE from "three";
import { CanvasErrorBoundary } from "@/components/three/CanvasErrorBoundary";

export type MenuPreviewVariant =
  | "espresso"
  | "mug"
  | "pastry"
  | "bean"
  | "donut"
  | "cake"
  | "wine"
  | "plant";

interface MenuItemPreviewProps {
  variant: MenuPreviewVariant;
  className?: string;
}

const SPRINKLE_COLORS = ["#ff6b4a", "#35e0c8", "#ffd166", "#f2f2f2", "#e6a936"];

const beanLayout: { pos: [number, number, number]; rot: [number, number, number]; s: number; c: string }[] = [
  { pos: [-0.25, 0, 0], rot: [0.3, 0.4, 0.2], s: 0.42, c: "#2b1a0f" },
  { pos: [0.28, 0.1, 0.1], rot: [-0.2, 0.6, -0.3], s: 0.36, c: "#33200f" },
  { pos: [0, -0.15, -0.2], rot: [0.5, -0.3, 0.4], s: 0.3, c: "#241609" },
];

function Sprinkles({ count = 14, radius = 0.42 }: { count?: number; radius?: number }) {
  const items = useMemo(
    () =>
      Array.from({ length: count }, () => {
        const a = Math.random() * Math.PI * 2;
        const r = Math.random() * radius;
        return {
          position: [Math.cos(a) * r, 0.135, Math.sin(a) * r] as [number, number, number],
          rotation: [Math.random() * Math.PI, Math.random() * Math.PI, 0] as [
            number,
            number,
            number,
          ],
          color: SPRINKLE_COLORS[Math.floor(Math.random() * SPRINKLE_COLORS.length)],
        };
      }),
    [count, radius],
  );

  return (
    <>
      {items.map((s, i) => (
        <mesh key={i} position={s.position} rotation={s.rotation}>
          <boxGeometry args={[0.05, 0.05, 0.015]} />
          <meshStandardMaterial
            color={s.color}
            emissive={s.color}
            emissiveIntensity={0.5}
            roughness={0.35}
          />
        </mesh>
      ))}
    </>
  );
}

function Pedestal() {
  return (
    <group position={[0, -0.62, 0]}>
      <mesh receiveShadow>
        <cylinderGeometry args={[0.78, 0.78, 0.05, 48]} />
        <meshStandardMaterial color="#141210" metalness={0.4} roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.026, 0]}>
        <torusGeometry args={[0.78, 0.013, 8, 48]} />
        <meshStandardMaterial
          color="#e6a936"
          metalness={0.9}
          roughness={0.2}
          emissive="#e6a936"
          emissiveIntensity={0.55}
        />
      </mesh>
    </group>
  );
}

function Shape({ variant }: { variant: MenuPreviewVariant }) {
  const group = useRef<THREE.Group>(null);
  const scaleRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((_, delta) => {
    if (!group.current) return;
    const target = hovered ? 1.6 : 0.35;
    group.current.rotation.y += delta * target;
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      hovered ? 0.15 : 0,
      delta * 4,
    );
    if (scaleRef.current) {
      const s = THREE.MathUtils.lerp(
        scaleRef.current.scale.x,
        hovered ? 1.1 : 1,
        delta * 6,
      );
      scaleRef.current.scale.setScalar(s);
    }
  });

  const gold = (
    <meshStandardMaterial
      color="#e6a936"
      metalness={0.9}
      roughness={0.2}
      emissive="#e6a936"
      emissiveIntensity={hovered ? 0.9 : 0.5}
    />
  );
  const ceramic = (
    <meshStandardMaterial color="#1c1712" metalness={0.25} roughness={0.3} />
  );

  return (
    <group
      ref={group}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <group ref={scaleRef}>
        {variant === "espresso" && (
          <>
            <mesh castShadow>
              <cylinderGeometry args={[0.55, 0.45, 0.75, 48]} />
              {ceramic}
            </mesh>
            <mesh position={[0, 0.375, 0]}>
              <torusGeometry args={[0.55, 0.03, 12, 48]} />
              {ceramic}
            </mesh>
            <mesh position={[0, 0.36, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <circleGeometry args={[0.5, 40]} />
              <meshStandardMaterial color="#241206" roughness={0.25} metalness={0.4} />
            </mesh>
            <mesh position={[0, 0.365, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <ringGeometry args={[0.3, 0.46, 40]} />
              <meshStandardMaterial
                color="#5c3416"
                roughness={0.3}
                metalness={0.3}
                emissive="#5c3416"
                emissiveIntensity={0.15}
              />
            </mesh>
            <mesh position={[0.62, -0.05, 0]} rotation={[0, 0, Math.PI * 0.3]} castShadow>
              <torusGeometry args={[0.26, 0.065, 16, 32, Math.PI * 1.4]} />
              {ceramic}
            </mesh>
          </>
        )}

        {variant === "mug" && (
          <>
            <mesh castShadow>
              <cylinderGeometry args={[0.5, 0.5, 1.05, 48]} />
              {ceramic}
            </mesh>
            <mesh position={[0, 0.53, 0]}>
              <torusGeometry args={[0.5, 0.03, 12, 48]} />
              {ceramic}
            </mesh>
            <mesh position={[0, 0.51, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <circleGeometry args={[0.46, 40]} />
              <meshStandardMaterial color="#c9a877" roughness={0.3} metalness={0.15} />
            </mesh>
            {[0.14, 0.05, -0.05, -0.16].map((_, i) => (
              <mesh
                key={i}
                position={[0, 0.515, 0]}
                rotation={[-Math.PI / 2, 0, 0]}
              >
                <torusGeometry args={[0.42 * (0.35 + i * 0.15), 0.012, 6, 32]} />
                <meshStandardMaterial color="#5c3416" roughness={0.3} />
              </mesh>
            ))}
            <mesh position={[0.66, 0, 0]} rotation={[0, 0, Math.PI * 0.5]} castShadow>
              <torusGeometry args={[0.3, 0.075, 16, 32, Math.PI * 1.5]} />
              {ceramic}
            </mesh>
          </>
        )}

        {variant === "pastry" && (
          <group>
            <mesh castShadow rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.5, 0.26, 16, 6, Math.PI * 1.6]} />
              <meshStandardMaterial color="#a06a2e" roughness={0.55} metalness={0.05} />
            </mesh>
            {[-0.3, -0.05, 0.2].map((x, i) => (
              <mesh key={i} position={[x, 0.16, 0]} rotation={[0.3, 0.5 + i, 0]}>
                <torusGeometry args={[0.24, 0.02, 6, 16, Math.PI]} />
                <meshStandardMaterial color="#6b3f18" roughness={0.6} />
              </mesh>
            ))}
            {Array.from({ length: 10 }).map((_, i) => {
              const a = Math.random() * Math.PI * 2;
              const r = Math.random() * 0.35;
              return (
                <mesh
                  key={i}
                  position={[Math.cos(a) * r, 0.22, Math.sin(a) * r]}
                  rotation={[Math.random(), Math.random(), 0]}
                >
                  <boxGeometry args={[0.035, 0.02, 0.015]} />
                  <meshStandardMaterial color="#f2ead9" roughness={0.5} />
                </mesh>
              );
            })}
          </group>
        )}

        {variant === "bean" && (
          <group>
            {beanLayout.map((b, i) => (
              <group key={i} position={b.pos} rotation={b.rot}>
                <mesh castShadow scale={b.s}>
                  <sphereGeometry args={[1, 16, 12]} />
                  <meshStandardMaterial color={b.c} roughness={0.5} />
                </mesh>
                <mesh scale={[b.s * 0.14, b.s * 1.05, b.s * 0.28]} position={[0, 0, b.s * 0.85]}>
                  <boxGeometry args={[1, 1, 1]} />
                  <meshStandardMaterial color="#e6a936" emissive="#e6a936" emissiveIntensity={0.3} roughness={0.4} />
                </mesh>
              </group>
            ))}
          </group>
        )}

        {variant === "donut" && (
          <group rotation={[Math.PI / 2, 0, 0]}>
            <mesh castShadow>
              <torusGeometry args={[0.45, 0.22, 20, 40]} />
              <meshStandardMaterial color="#a06a2e" roughness={0.6} />
            </mesh>
            <mesh position={[0, 0, 0.11]}>
              <torusGeometry args={[0.45, 0.15, 20, 40]} />
              <meshStandardMaterial
                color="#ff8fb1"
                roughness={0.3}
                metalness={0.1}
                emissive="#ff8fb1"
                emissiveIntensity={0.2}
              />
            </mesh>
            <group position={[0, 0, 0.2]}>
              <Sprinkles count={16} radius={0.42} />
            </group>
          </group>
        )}

        {variant === "cake" && (
          <group>
            <mesh castShadow position={[0, -0.15, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.5, 0.5, 0.9, 3]} />
              <meshStandardMaterial color="#3a2213" roughness={0.6} />
            </mesh>
            <mesh position={[0, -0.15, 0.34]} rotation={[Math.PI / 2, 0, 0]}>
              <planeGeometry args={[0.9, 0.9]} />
              <meshStandardMaterial color="#efe2c8" roughness={0.35} />
            </mesh>
            <mesh position={[0, 0.28, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.06, 0.5, 0.14, 3]} />
              <meshStandardMaterial color="#f7f1e3" roughness={0.3} />
            </mesh>
            <mesh position={[0, 0.05, 0.36]} rotation={[0.2, 0, 0]}>
              <boxGeometry args={[0.05, 0.5, 0.02]} />
              <meshStandardMaterial
                color="#7a1f2b"
                roughness={0.25}
                emissive="#7a1f2b"
                emissiveIntensity={0.2}
              />
            </mesh>
            <mesh position={[0, 0.35, 0]} castShadow>
              <sphereGeometry args={[0.08, 16, 16]} />
              <meshStandardMaterial
                color="#c81e3a"
                roughness={0.15}
                metalness={0.1}
                emissive="#c81e3a"
                emissiveIntensity={0.35}
              />
            </mesh>
          </group>
        )}

        {variant === "wine" && (
          <group>
            <mesh position={[0, 0.35, 0]} castShadow>
              <cylinderGeometry args={[0.34, 0.14, 0.55, 32, 1, true]} />
              <meshPhysicalMaterial
                color="#ffffff"
                transparent
                opacity={0.15}
                roughness={0.04}
                transmission={0.92}
                thickness={0.2}
                clearcoat={1}
                side={THREE.DoubleSide}
              />
            </mesh>
            <mesh position={[0, 0.22, 0]}>
              <cylinderGeometry args={[0.25, 0.14, 0.28, 32]} />
              <meshStandardMaterial
                color="#c81e3a"
                emissive="#c81e3a"
                emissiveIntensity={0.35}
                roughness={0.15}
              />
            </mesh>
            <mesh position={[0, -0.02, 0]}>
              <cylinderGeometry args={[0.02, 0.02, 0.4, 12]} />
              <meshStandardMaterial color="#f2ead9" roughness={0.1} metalness={0.1} />
            </mesh>
            <mesh position={[0, -0.22, 0]}>
              <cylinderGeometry args={[0.16, 0.18, 0.03, 32]} />
              <meshStandardMaterial color="#f2ead9" roughness={0.1} metalness={0.1} />
            </mesh>
          </group>
        )}

        {variant === "plant" && (
          <group>
            <mesh castShadow position={[0, -0.35, 0]}>
              <cylinderGeometry args={[0.32, 0.24, 0.4, 24]} />
              <meshStandardMaterial color="#5c2e1a" roughness={0.8} />
            </mesh>
            {Array.from({ length: 8 }).map((_, i) => {
              const angle = (i / 8) * Math.PI * 2;
              return (
                <mesh
                  key={i}
                  position={[Math.cos(angle) * 0.12, 0.05, Math.sin(angle) * 0.12]}
                  rotation={[Math.random() * 0.5, angle, 0]}
                  scale={0.22}
                  castShadow
                >
                  <sphereGeometry args={[1, 8, 6]} />
                  <meshStandardMaterial
                    color={i % 2 === 0 ? "#1f6b3a" : "#278f4a"}
                    roughness={0.6}
                    emissive={i % 2 === 0 ? "#1f6b3a" : "#278f4a"}
                    emissiveIntensity={0.12}
                  />
                </mesh>
              );
            })}
            {[0, 1, 2].map((i) => {
              const angle = (i / 3) * Math.PI * 2 + 0.5;
              return (
                <mesh key={i} position={[Math.cos(angle) * 0.16, 0.28, Math.sin(angle) * 0.16]}>
                  <sphereGeometry args={[0.035, 8, 8]} />
                  <meshStandardMaterial
                    color="#ff8fb1"
                    emissive="#ff8fb1"
                    emissiveIntensity={0.6}
                  />
                </mesh>
              );
            })}
          </group>
        )}

        {!["bean", "cake", "wine", "plant"].includes(variant) && (
          <mesh position={[0, -0.6, 0]}>
            <torusGeometry args={[0.68, 0.022, 8, 40]} />
            {gold}
          </mesh>
        )}
      </group>

      <Pedestal />
    </group>
  );
}

/** Compact self-contained 3D preview used inside menu cards — lit and grounded like product photography. */
export function MenuItemPreview({ variant, className = "" }: MenuItemPreviewProps) {
  return (
    <CanvasErrorBoundary className={className}>
      <Canvas
        className={className}
        dpr={[1, 1.5]}
        shadows
        camera={{ position: [0, 0.5, 3.1], fov: 35 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.6} color="#ffedc2" />
        <spotLight
          position={[2, 3, 2]}
          angle={0.5}
          penumbra={0.7}
          intensity={3.2}
          color="#ffb347"
          castShadow
        />
        <pointLight position={[-2, 0.5, -1.5]} intensity={0.9} color="#35e0c8" />
        <pointLight position={[1.5, -0.5, 1.5]} intensity={0.4} color="#ff6b4a" />
        <Suspense fallback={null}>
          <Shape variant={variant} />
          <Environment preset="apartment" environmentIntensity={0.5} />
          <ContactShadows
            position={[0, -0.68, 0]}
            opacity={0.6}
            scale={4}
            blur={2}
            far={1.5}
            resolution={256}
            color="#000000"
          />
        </Suspense>
      </Canvas>
    </CanvasErrorBoundary>
  );
}
