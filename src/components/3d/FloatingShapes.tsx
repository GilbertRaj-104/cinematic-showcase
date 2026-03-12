import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

function GlowingCube({ position, color, speed = 1, scale = 1 }: { position: [number, number, number]; color: string; speed?: number; scale?: number }) {
  const ref = useRef<THREE.Mesh>(null!);
  const offset = useMemo(() => Math.random() * Math.PI * 2, []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() * speed;
    ref.current.rotation.x = t * 0.8 + offset;
    ref.current.rotation.y = t * 1.2;
    ref.current.rotation.z = t * 0.4;
    ref.current.position.y = position[1] + Math.sin(t + offset) * 0.8;
  });

  return (
    <mesh ref={ref} position={position} scale={scale}>
      <boxGeometry args={[1, 1, 1]} />
      <meshPhysicalMaterial
        color={color}
        metalness={0.95}
        roughness={0.05}
        emissive={color}
        emissiveIntensity={0.3}
        clearcoat={1}
        envMapIntensity={2}
      />
    </mesh>
  );
}

function HexRing({ position, color, speed = 1, scale = 1 }: { position: [number, number, number]; color: string; speed?: number; scale?: number }) {
  const ref = useRef<THREE.Mesh>(null!);
  const offset = useMemo(() => Math.random() * Math.PI * 2, []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() * speed;
    ref.current.rotation.x = Math.PI / 2;
    ref.current.rotation.z = t * 0.6 + offset;
    ref.current.position.y = position[1] + Math.sin(t * 0.7 + offset) * 0.5;
  });

  return (
    <mesh ref={ref} position={position} scale={scale}>
      <torusGeometry args={[1, 0.08, 6, 6]} />
      <meshPhysicalMaterial
        color={color}
        metalness={1}
        roughness={0}
        emissive={color}
        emissiveIntensity={0.5}
        clearcoat={1}
        envMapIntensity={3}
      />
    </mesh>
  );
}

function GamingDiamond({ position, color, speed = 1, scale = 1 }: { position: [number, number, number]; color: string; speed?: number; scale?: number }) {
  const ref = useRef<THREE.Mesh>(null!);
  const offset = useMemo(() => Math.random() * Math.PI * 2, []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() * speed;
    ref.current.rotation.y = t * 1.5;
    ref.current.rotation.x = Math.sin(t * 0.5) * 0.3;
    ref.current.position.y = position[1] + Math.sin(t * 1.2 + offset) * 0.6;
  });

  return (
    <mesh ref={ref} position={position} scale={scale}>
      <octahedronGeometry args={[1, 0]} />
      <meshPhysicalMaterial
        color={color}
        metalness={0.9}
        roughness={0.05}
        emissive={color}
        emissiveIntensity={0.4}
        clearcoat={1}
        transmission={0.2}
        thickness={1}
        envMapIntensity={2.5}
      />
    </mesh>
  );
}

export function FloatingShapes() {
  return (
    <group>
      <GlowingCube position={[-3.5, 1, -2]} color="#00ff88" speed={0.8} scale={0.7} />
      <GlowingCube position={[4, -0.5, -4]} color="#a855f7" speed={0.5} scale={0.5} />
      <GlowingCube position={[1.5, 2.5, -6]} color="#00d4ff" speed={0.6} scale={0.4} />
      <HexRing position={[2.5, 1.5, -1]} color="#00ff88" speed={0.4} scale={1.2} />
      <HexRing position={[-4, -1, -3]} color="#ff3388" speed={0.6} scale={0.8} />
      <GamingDiamond position={[0, 0.5, -3]} color="#a855f7" speed={0.7} scale={1.0} />
      <GamingDiamond position={[-2, -1.5, -1]} color="#00d4ff" speed={0.9} scale={0.6} />
      <GamingDiamond position={[3.5, 2, -5]} color="#00ff88" speed={0.4} scale={0.8} />
    </group>
  );
}
