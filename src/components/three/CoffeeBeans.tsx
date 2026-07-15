import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface CoffeeBeansProps {
  count?: number;
  radius?: number;
}

interface BeanDatum {
  position: THREE.Vector3;
  rotation: THREE.Euler;
  scale: number;
  speed: number;
  offset: number;
}

const dummy = new THREE.Object3D();

/** A slow-drifting ring of procedural "beans" (flattened, creased spheres). */
export function CoffeeBeans({ count = 60, radius = 3.2 }: CoffeeBeansProps) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const creaseRef = useRef<THREE.InstancedMesh>(null);

  const beans = useMemo<BeanDatum[]>(() => {
    return Array.from({ length: count }, () => {
      const angle = Math.random() * Math.PI * 2;
      const r = radius * (0.55 + Math.random() * 0.55);
      return {
        position: new THREE.Vector3(
          Math.cos(angle) * r,
          (Math.random() - 0.5) * 2.2,
          Math.sin(angle) * r,
        ),
        rotation: new THREE.Euler(
          Math.random() * Math.PI,
          Math.random() * Math.PI,
          Math.random() * Math.PI,
        ),
        scale: 0.06 + Math.random() * 0.05,
        speed: 0.15 + Math.random() * 0.25,
        offset: Math.random() * Math.PI * 2,
      };
    });
  }, [count, radius]);

  useFrame((state) => {
    const mesh = meshRef.current;
    const crease = creaseRef.current;
    if (!mesh || !crease) return;
    const t = state.clock.elapsedTime;

    beans.forEach((bean, i) => {
      const bob = Math.sin(t * bean.speed + bean.offset) * 0.15;
      dummy.position.copy(bean.position).setY(bean.position.y + bob);
      dummy.rotation.set(
        bean.rotation.x + t * 0.05,
        bean.rotation.y + t * 0.08,
        bean.rotation.z,
      );
      dummy.scale.setScalar(bean.scale);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      crease.setMatrixAt(i, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
    crease.instanceMatrix.needsUpdate = true;
  });

  return (
    <group>
      <instancedMesh ref={meshRef} args={[undefined, undefined, count]} castShadow>
        <sphereGeometry args={[1, 12, 8]} />
        <meshStandardMaterial color="#2b1a0f" roughness={0.55} metalness={0.1} />
      </instancedMesh>
      {/* thin crease line down the middle of each bean, offset slightly outward */}
      <instancedMesh ref={creaseRef} args={[undefined, undefined, count]}>
        <boxGeometry args={[0.15, 1.6, 0.06]} />
        <meshStandardMaterial
          color="#e6a936"
          roughness={0.35}
          metalness={0.3}
          emissive="#e6a936"
          emissiveIntensity={0.35}
        />
      </instancedMesh>
    </group>
  );
}
