import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

export function CinematicCamera() {
  const { camera } = useThree();
  const mouse = useRef({ x: 0, y: 0 });

  useFrame(({ clock, pointer }) => {
    const t = clock.getElapsedTime();

    // Smooth mouse tracking
    mouse.current.x += (pointer.x * 0.5 - mouse.current.x) * 0.02;
    mouse.current.y += (pointer.y * 0.3 - mouse.current.y) * 0.02;

    // Cinematic orbital path
    const radius = 8;
    camera.position.x = Math.sin(t * 0.1) * radius * 0.3 + mouse.current.x * 2;
    camera.position.y = 1.5 + Math.sin(t * 0.15) * 0.8 + mouse.current.y * 1.5;
    camera.position.z = 6 + Math.cos(t * 0.1) * radius * 0.15;

    camera.lookAt(new THREE.Vector3(0, 0, -2));
  });

  return null;
}
