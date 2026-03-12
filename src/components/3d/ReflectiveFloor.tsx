import { MeshReflectorMaterial } from "@react-three/drei";

export function ReflectiveFloor() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -3, 0]}>
      <planeGeometry args={[50, 50]} />
      <MeshReflectorMaterial
        blur={[500, 200]}
        resolution={1024}
        mixBlur={0.9}
        mixStrength={20}
        roughness={0.6}
        depthScale={1.5}
        minDepthThreshold={0.3}
        maxDepthThreshold={1.5}
        color="#060610"
        metalness={0.9}
        mirror={0.6}
      />
    </mesh>
  );
}
