import { Canvas } from "@react-three/fiber";
import { Environment, Stars } from "@react-three/drei";
import { Bloom, EffectComposer, ChromaticAberration, Vignette } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import { Suspense } from "react";
import { FloatingShapes } from "./FloatingShapes";
import { ParticleField } from "./ParticleField";
import { CinematicCamera } from "./CinematicCamera";
import { ReflectiveFloor } from "./ReflectiveFloor";
import { SceneLighting } from "./SceneLighting";

export function PortfolioScene() {
  return (
    <div className="absolute inset-0">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0, 1.5, 6], fov: 55, near: 0.1, far: 100 }}
        gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
      >
        <color attach="background" args={["#06060f"]} />
        <fog attach="fog" args={["#06060f", 8, 30]} />

        <Suspense fallback={null}>
          <SceneLighting />
          <CinematicCamera />
          <FloatingShapes />
          <ParticleField count={600} />
          <ReflectiveFloor />
          <Stars radius={50} depth={50} count={2000} factor={4} saturation={0.5} fade speed={1} />
          <Environment preset="night" />
        </Suspense>

        <EffectComposer>
          <Bloom
            intensity={1.5}
            luminanceThreshold={0.2}
            luminanceSmoothing={0.9}
            mipmapBlur
          />
          <ChromaticAberration
            blendFunction={BlendFunction.NORMAL}
            offset={[0.0008, 0.0008] as any}
            radialModulation={false}
            modulationOffset={0}
          />
          <Vignette darkness={0.6} offset={0.3} />
        </EffectComposer>
      </Canvas>
    </div>
  );
}
