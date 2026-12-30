import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Sphere, Box, Float, Text3D, Center } from "@react-three/drei";
import * as THREE from "three";

const FloatingShape = ({ position, color, shape = "box" }: { 
  position: [number, number, number]; 
  color: string; 
  shape?: "box" | "sphere" 
}) => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.01;
      meshRef.current.rotation.y += 0.01;
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime + position[0]) * 0.2;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={0.5}>
      {shape === "sphere" ? (
        <Sphere ref={meshRef} position={position} args={[0.5, 16, 16]}>
          <meshStandardMaterial color={color} />
        </Sphere>
      ) : (
        <Box ref={meshRef} position={position} args={[0.8, 0.8, 0.8]}>
          <meshStandardMaterial color={color} />
        </Box>
      )}
    </Float>
  );
};

const Scene = () => {
  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.6} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <pointLight position={[-10, -10, -10]} color="#3b82f6" intensity={0.5} />

      {/* Floating Elements */}
      <FloatingShape position={[-3, 0, -2]} color="#3b82f6" shape="box" />
      <FloatingShape position={[3, 1, -1]} color="#10b981" shape="sphere" />
      <FloatingShape position={[0, -1, -3]} color="#8b5cf6" shape="box" />
      <FloatingShape position={[-1, 2, 0]} color="#f59e0b" shape="sphere" />
      <FloatingShape position={[2, -1, 1]} color="#ef4444" shape="box" />

      {/* Controls */}
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
    </>
  );
};

const FloatingElements3D = ({ className = "" }: { className?: string }) => {
  return (
    <div className={`w-full h-full ${className}`}>
      <Canvas
        camera={{ position: [0, 0, 8], fov: 50 }}
        style={{ background: 'transparent' }}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default FloatingElements3D;