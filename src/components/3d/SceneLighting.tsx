import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export function SceneLighting() {
  const light1 = useRef<THREE.PointLight>(null!);
  const light2 = useRef<THREE.PointLight>(null!);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    light1.current.position.x = Math.sin(t * 0.3) * 5;
    light1.current.position.z = Math.cos(t * 0.3) * 5;
    light2.current.position.x = Math.cos(t * 0.2) * 4;
    light2.current.position.z = Math.sin(t * 0.2) * 4;
  });

  return (
    <>
      <ambientLight intensity={0.15} />
      <pointLight ref={light1} position={[5, 5, 5]} color="#8b5cf6" intensity={40} distance={20} />
      <pointLight ref={light2} position={[-5, 3, -5]} color="#06b6d4" intensity={30} distance={20} />
      <pointLight position={[0, 8, 0]} color="#f59e0b" intensity={15} distance={25} />
      <spotLight
        position={[0, 10, 5]}
        angle={0.4}
        penumbra={0.8}
        intensity={20}
        color="#ffffff"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
    </>
  );
}
