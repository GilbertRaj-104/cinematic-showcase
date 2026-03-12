import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

function FloatingTorus({ position, color, speed = 1, scale = 1 }: { position: [number, number, number]; color: string; speed?: number; scale?: number }) {
  const ref = useRef<THREE.Mesh>(null!);
  const offset = useMemo(() => Math.random() * Math.PI * 2, []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() * speed;
    ref.current.rotation.x = t * 0.4 + offset;
    ref.current.rotation.y = t * 0.6;
    ref.current.position.y = position[1] + Math.sin(t + offset) * 0.5;
  });

  return (
    <mesh ref={ref} position={position} scale={scale}>
      <torusKnotGeometry args={[0.8, 0.3, 128, 32]} />
      <meshPhysicalMaterial
        color={color}
        metalness={0.9}
        roughness={0.1}
        clearcoat={1}
        clearcoatRoughness={0.1}
        envMapIntensity={2}
      />
    </mesh>
  );
}

function FloatingSphere({ position, color, speed = 1, scale = 1 }: { position: [number, number, number]; color: string; speed?: number; scale?: number }) {
  const ref = useRef<THREE.Mesh>(null!);
  const offset = useMemo(() => Math.random() * Math.PI * 2, []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() * speed;
    ref.current.rotation.y = t * 0.3;
    ref.current.position.y = position[1] + Math.sin(t * 0.8 + offset) * 0.6;
    ref.current.position.x = position[0] + Math.cos(t * 0.5 + offset) * 0.3;
  });

  return (
    <mesh ref={ref} position={position} scale={scale}>
      <icosahedronGeometry args={[1, 3]} />
      <meshPhysicalMaterial
        color={color}
        metalness={0.8}
        roughness={0.05}
        clearcoat={1}
        transmission={0.3}
        thickness={1.5}
        envMapIntensity={3}
      />
    </mesh>
  );
}

function FloatingOctahedron({ position, color, speed = 1, scale = 1 }: { position: [number, number, number]; color: string; speed?: number; scale?: number }) {
  const ref = useRef<THREE.Mesh>(null!);
  const offset = useMemo(() => Math.random() * Math.PI * 2, []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() * speed;
    ref.current.rotation.x = t * 0.5 + offset;
    ref.current.rotation.z = t * 0.3;
    ref.current.position.y = position[1] + Math.sin(t * 1.2 + offset) * 0.4;
  });

  return (
    <mesh ref={ref} position={position} scale={scale}>
      <octahedronGeometry args={[1, 0]} />
      <meshPhysicalMaterial
        color={color}
        metalness={1}
        roughness={0.05}
        clearcoat={1}
        envMapIntensity={2.5}
      />
    </mesh>
  );
}

export function FloatingShapes() {
  return (
    <group>
      <FloatingTorus position={[-3, 1, -2]} color="#8b5cf6" speed={0.6} scale={0.8} />
      <FloatingTorus position={[4, -1, -4]} color="#06b6d4" speed={0.4} scale={0.6} />
      <FloatingSphere position={[2, 2, -1]} color="#f59e0b" speed={0.7} scale={0.7} />
      <FloatingSphere position={[-4, -1.5, -3]} color="#ec4899" speed={0.5} scale={0.5} />
      <FloatingOctahedron position={[0, 0.5, -3]} color="#8b5cf6" speed={0.5} scale={1.2} />
      <FloatingOctahedron position={[-2, -2, -1]} color="#06b6d4" speed={0.8} scale={0.6} />
      <FloatingOctahedron position={[3.5, 1.5, -5]} color="#f59e0b" speed={0.3} scale={0.9} />
    </group>
  );
}
