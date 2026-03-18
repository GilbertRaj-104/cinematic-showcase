import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Stars, Text, PresentationControls } from '@react-three/drei';
import * as THREE from 'three';

const FloatingShapes = () => {
  const torusRef = useRef<THREE.Mesh>(null);
  const icosahedronRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (torusRef.current) {
      torusRef.current.rotation.x += 0.002;
      torusRef.current.rotation.y += 0.003;
    }
    if (icosahedronRef.current) {
      icosahedronRef.current.rotation.x -= 0.001;
      icosahedronRef.current.rotation.y -= 0.002;
    }
  });

  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} color="#ff3366" />
      <directionalLight position={[-10, -10, -5]} intensity={1} color="#33ccff" />
      
      <Float speed={1.5} rotationIntensity={1.5} floatIntensity={2}>
        <mesh ref={torusRef} position={[2.5, 1, -2]}>
          <torusKnotGeometry args={[1, 0.3, 128, 32]} />
          <meshStandardMaterial 
            color="#222" 
            roughness={0.1} 
            metalness={0.8}
            wireframe={true}
          />
        </mesh>
      </Float>

      <Float speed={2} rotationIntensity={2} floatIntensity={1.5}>
        <mesh ref={icosahedronRef} position={[-2.5, -1, -3]}>
          <icosahedronGeometry args={[1.2, 0]} />
          <meshStandardMaterial 
            color="#111" 
            roughness={0.2} 
            metalness={0.9}
            envMapIntensity={1}
            wireframe={true}
          />
        </mesh>
      </Float>
      
      <Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />
    </>
  );
};

const Background3D: React.FC = () => {
  return (
    <div className="canvas-container">
      <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
        <fog attach="fog" args={['#050505', 5, 15]} />
        <FloatingShapes />
      </Canvas>
    </div>
  );
};

export default Background3D;
