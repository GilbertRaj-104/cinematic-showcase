import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export function SceneLighting() {
  const light1 = useRef<THREE.PointLight>(null!);
  const light2 = useRef<THREE.PointLight>(null!);
  const light3 = useRef<THREE.PointLight>(null!);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    light1.current.position.x = Math.sin(t * 0.5) * 6;
    light1.current.position.z = Math.cos(t * 0.5) * 6;
    light2.current.position.x = Math.cos(t * 0.3) * 5;
    light2.current.position.z = Math.sin(t * 0.3) * 5;
    light3.current.position.x = Math.sin(t * 0.7 + 2) * 4;
    light3.current.position.z = Math.cos(t * 0.7 + 2) * 4;
  });

  return (
    <>
      <ambientLight intensity={0.08} />
      <pointLight ref={light1} position={[5, 4, 5]} color="#00ff88" intensity={50} distance={20} />
      <pointLight ref={light2} position={[-5, 3, -5]} color="#a855f7" intensity={40} distance={20} />
      <pointLight ref={light3} position={[0, 5, 0]} color="#00d4ff" intensity={30} distance={25} />
      <pointLight position={[0, 8, 0]} color="#ff3388" intensity={10} distance={25} />
      <spotLight
        position={[0, 12, 5]}
        angle={0.3}
        penumbra={0.9}
        intensity={25}
        color="#00ff88"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
    </>
  );
}
