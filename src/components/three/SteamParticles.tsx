import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface SteamParticlesProps {
  count?: number;
  origin?: [number, number, number];
  spread?: number;
  height?: number;
}

/** Rising, drifting steam built from a plain Points buffer — no textures required. */
export function SteamParticles({
  count = 120,
  origin = [0, 0.5, 0],
  spread = 0.35,
  height = 2.4,
}: SteamParticlesProps) {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, seeds } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const seeds = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * spread;
      positions[i * 3 + 1] = Math.random() * height;
      positions[i * 3 + 2] = (Math.random() - 0.5) * spread;
      seeds[i] = Math.random() * Math.PI * 2;
    }
    return { positions, seeds };
  }, [count, spread, height]);

  useFrame((state, delta) => {
    const points = pointsRef.current;
    if (!points) return;
    const array = points.geometry.attributes.position.array as Float32Array;
    const t = state.clock.elapsedTime;

    for (let i = 0; i < count; i++) {
      const idx = i * 3;
      array[idx + 1] += delta * 0.35;
      array[idx] += Math.sin(t * 0.6 + seeds[i]) * 0.0018;
      array[idx + 2] += Math.cos(t * 0.5 + seeds[i]) * 0.0018;

      if (array[idx + 1] > height) {
        array[idx + 1] = 0;
        array[idx] = (Math.random() - 0.5) * spread;
        array[idx + 2] = (Math.random() - 0.5) * spread;
      }
    }
    points.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={pointsRef} position={origin}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#ffe9bd"
        size={0.05}
        transparent
        opacity={0.45}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
      />
    </points>
  );
}
