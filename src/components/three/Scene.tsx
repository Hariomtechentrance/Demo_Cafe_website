import { Suspense, type ReactNode } from "react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows, Environment } from "@react-three/drei";
import { Bloom, EffectComposer, Vignette } from "@react-three/postprocessing";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { FloatingDust } from "@/components/three/FloatingDust";
import { CanvasErrorBoundary } from "@/components/three/CanvasErrorBoundary";

interface SceneProps {
  children: ReactNode;
  cameraPosition?: [number, number, number];
  fov?: number;
  shadows?: boolean;
  className?: string;
  dust?: boolean;
}

/** Shared Canvas: moody lighting rig + selective gold bloom, used across every 3D scene. */
export function Scene({
  children,
  cameraPosition = [0, 0.6, 5],
  fov = 40,
  shadows = true,
  className = "",
  dust = true,
}: SceneProps) {
  const reducedMotion = useReducedMotion();

  return (
    <CanvasErrorBoundary className={className}>
      <Canvas
        className={className}
        shadows={shadows}
        dpr={[1, 1.5]}
        camera={{ position: cameraPosition, fov }}
        gl={{ antialias: true }}
      >
        <color attach="background" args={["#0a0a0a"]} />
        <fog attach="fog" args={["#0a0a0a", 9, 20]} />

        <ambientLight intensity={0.5} color="#ffedc2" />
        <spotLight
          position={[3, 4, 3]}
          angle={0.45}
          penumbra={0.6}
          intensity={3.4}
          color="#ffb347"
          castShadow={shadows}
          shadow-mapSize={[1024, 1024]}
        />
        <spotLight
          position={[-3, 1.5, -2]}
          angle={0.5}
          penumbra={1}
          intensity={1.6}
          color="#e6a936"
        />
        <pointLight position={[0, -1, -3]} intensity={0.9} color="#35e0c8" />
        <pointLight position={[2.5, 1, 2]} intensity={0.5} color="#ff6b4a" />

        <Suspense fallback={null}>
          {children}
          {dust && <FloatingDust />}
          <Environment preset="city" environmentIntensity={0.4} />
          <ContactShadows
            position={[0, -1.05, 0]}
            opacity={0.55}
            scale={10}
            blur={2.4}
            far={2}
            color="#000000"
          />
        </Suspense>

        {!reducedMotion && (
          <EffectComposer multisampling={0}>
            <Bloom
              luminanceThreshold={0.22}
              luminanceSmoothing={0.4}
              intensity={1.1}
              mipmapBlur
            />
            <Vignette eskil={false} offset={0.25} darkness={0.55} />
          </EffectComposer>
        )}
      </Canvas>
    </CanvasErrorBoundary>
  );
}
