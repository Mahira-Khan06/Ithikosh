import React from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";

function QutubModel() {
  const { scene } = useGLTF("/models/qutubminar.glb");
  return <primitive object={scene} scale={1.2} position={[0, -1, 0]} />;
}

export default function QutubMinar() {
  return (
    <Canvas camera={{ position: [0, 3, 6], fov: 45 }}>
      {/* Lights */}
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 10, 5]} intensity={1.2} />

      {/* Model */}
      <QutubModel />

      {/* Controls */}
      <OrbitControls
        enablePan={false}
        enableZoom={true}
        minDistance={3}
        maxDistance={10}
        maxPolarAngle={Math.PI / 2}
        autoRotate={true}
        autoRotateSpeed={0.7}
      />
    </Canvas>
  );
}

