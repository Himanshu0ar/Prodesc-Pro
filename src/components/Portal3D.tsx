import { Suspense, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Torus, Ring, Float } from "@react-three/drei";
import * as THREE from "three";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const PortalRings = () => {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.z += 0.01;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Outer ring */}
      <Ring args={[1.8, 2, 32]} rotation={[Math.PI / 2, 0, 0]}>
        <meshStandardMaterial 
          color="#00d4ff" 
          transparent 
          opacity={0.6}
          emissive="#003366"
        />
      </Ring>
      
      {/* Middle ring */}
      <Ring args={[1.4, 1.6, 32]} rotation={[Math.PI / 2, 0, Math.PI / 4]}>
        <meshStandardMaterial 
          color="#00ff88" 
          transparent 
          opacity={0.8}
          emissive="#002233"
        />
      </Ring>
      
      {/* Inner ring */}
      <Ring args={[1, 1.2, 32]} rotation={[Math.PI / 2, 0, Math.PI / 2]}>
        <meshStandardMaterial 
          color="#ff0080" 
          transparent 
          opacity={0.9}
          emissive="#330022"
        />
      </Ring>
      
      {/* Energy particles */}
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i / 12) * Math.PI * 2;
        return (
          <Float key={i} speed={2 + i * 0.1} rotationIntensity={0.5}>
            <mesh position={[
              Math.cos(angle) * 1.5, 
              Math.sin(angle) * 1.5, 
              Math.sin(angle * 3) * 0.2
            ]}>
              <sphereGeometry args={[0.02, 8, 8]} />
              <meshStandardMaterial 
                color="#ffffff" 
                emissive="#ffffff"
                emissiveIntensity={0.5}
              />
            </mesh>
          </Float>
        );
      })}
    </group>
  );
};

interface Portal3DButtonProps {
  onClick: () => void;
  children: React.ReactNode;
  className?: string;
  disabled?: boolean;
}

const Portal3DButton = ({ onClick, children, className = "", disabled = false }: Portal3DButtonProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  return (
    <div className="relative group">
      {/* 3D Portal Canvas */}
      <div className={cn(
        "absolute inset-0 rounded-lg overflow-hidden pointer-events-none",
        "opacity-0 group-hover:opacity-100 transition-opacity duration-500",
        disabled && "opacity-30"
      )}>
        <Canvas
          camera={{ position: [0, 0, 4], fov: 50 }}
          style={{ background: 'transparent' }}
        >
          <Suspense fallback={null}>
            <ambientLight intensity={0.3} />
            <pointLight position={[0, 0, 2]} intensity={0.8} color="#00d4ff" />
            <PortalRings />
          </Suspense>
        </Canvas>
      </div>

      {/* Button */}
      <Button
        onClick={onClick}
        disabled={disabled}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onMouseDown={() => setIsPressed(true)}
        onMouseUp={() => setIsPressed(false)}
        className={cn(
          "relative overflow-hidden",
          "bg-gradient-primary hover:shadow-glow",
          "border border-primary/30 hover:border-primary/60",
          "transition-all duration-300",
          isHovered && "scale-105 shadow-holographic",
          isPressed && "scale-95",
          className
        )}
      >
        {/* Background glow effect */}
        <div className={cn(
          "absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20",
          "opacity-0 group-hover:opacity-100 transition-opacity duration-500",
          "animate-pulse"
        )} />
        
        {/* Content */}
        <span className="relative z-10 flex items-center gap-2 font-semibold">
          {children}
        </span>
        
        {/* Portal entrance effect */}
        {isHovered && (
          <div className={cn(
            "absolute inset-0 bg-gradient-to-r",
            "from-transparent via-primary/10 to-transparent",
            "animate-[shimmer_1.5s_ease-in-out_infinite]"
          )} />
        )}
      </Button>
    </div>
  );
};

export default Portal3DButton;
export { PortalRings };