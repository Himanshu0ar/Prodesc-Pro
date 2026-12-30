import { Suspense, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Sphere, Box, Float, Ring, Torus } from "@react-three/drei";
import * as THREE from "three";

interface Interactive3DCoreProps {
  isActive?: boolean;
  onInteraction?: () => void;
}

const Neural3DCore = ({ isActive = false, onInteraction }: Interactive3DCoreProps) => {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.005;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
      
      if (hovered) {
        groupRef.current.scale.setScalar(1.1);
      } else {
        groupRef.current.scale.setScalar(1);
      }
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.3}>
      <group 
        ref={groupRef}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        onClick={onInteraction}
      >
        {/* Central Core */}
        <Sphere args={[1, 32, 32]} position={[0, 0, 0]}>
          <meshStandardMaterial 
            color={isActive ? "#00d4ff" : "#0080ff"} 
            emissive={isActive ? "#001a33" : "#000d1a"}
            transparent
            opacity={0.8}
          />
        </Sphere>
        
        {/* Neural Rings */}
        {[0, 1, 2].map((i) => (
          <Ring 
            key={i}
            args={[1.5 + i * 0.5, 1.7 + i * 0.5, 32]} 
            position={[0, 0, 0]}
            rotation={[Math.PI / 4, i * Math.PI / 3, 0]}
          >
            <meshStandardMaterial 
              color="#00ff88" 
              transparent 
              opacity={0.3}
              emissive="#002211"
            />
          </Ring>
        ))}
        
        {/* Data Nodes */}
        {Array.from({ length: 8 }).map((_, i) => {
          const angle = (i / 8) * Math.PI * 2;
          return (
            <Sphere 
              key={i}
              args={[0.1, 16, 16]} 
              position={[
                Math.cos(angle) * 2.5, 
                Math.sin(angle * 0.5) * 0.5,
                Math.sin(angle) * 2.5
              ]}
            >
              <meshStandardMaterial 
                color="#ff0080" 
                emissive="#330011"
                transparent
                opacity={0.9}
              />
            </Sphere>
          );
        })}
      </group>
    </Float>
  );
};

const ContentModule3D = ({ 
  position, 
  label, 
  isActive = false, 
  color = "#0080ff",
  onClick 
}: {
  position: [number, number, number];
  label: string;
  isActive?: boolean;
  color?: string;
  onClick?: () => void;
}) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.01;
      if (isActive) {
        meshRef.current.position.y = position[1] + Math.sin(Date.now() * 0.003) * 0.1;
      }
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.2}>
      <Box 
        ref={meshRef}
        position={position}
        args={[1.2, 0.8, 0.2]}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        onClick={onClick}
      >
        <meshStandardMaterial 
          color={hovered ? "#00ff88" : color}
          transparent
          opacity={0.8}
          emissive={isActive ? "#001a33" : "#000"}
        />
      </Box>
    </Float>
  );
};

const SEOVisualization3D = ({ 
  metrics = { keyword: 85, readability: 92, uniqueness: 78 },
  position = [0, 0, 0] 
}: {
  metrics?: { keyword: number; readability: number; uniqueness: number };
  position?: [number, number, number];
}) => {
  const colors = ["#00d4ff", "#00ff88", "#ff0080"];
  const labels = ["Keyword", "Readability", "Uniqueness"];
  const values = [metrics.keyword, metrics.readability, metrics.uniqueness];

  return (
    <group position={position}>
      {values.map((value, i) => {
        const height = (value / 100) * 2;
        return (
          <group key={i}>
            <Box 
              position={[i * 0.8 - 0.8, height / 2, 0]}
              args={[0.3, height, 0.3]}
            >
              <meshStandardMaterial 
                color={colors[i]}
                transparent
                opacity={0.8}
                emissive={colors[i]}
                emissiveIntensity={0.2}
              />
            </Box>
          </group>
        );
      })}
    </group>
  );
};

interface Interactive3DSceneProps {
  showCore?: boolean;
  showModules?: boolean;
  showVisualization?: boolean;
  onCoreInteraction?: () => void;
  onModuleClick?: (moduleId: string) => void;
  activeModules?: string[];
  className?: string;
}

const Interactive3DScene = ({
  showCore = true,
  showModules = false,
  showVisualization = false,
  onCoreInteraction,
  onModuleClick,
  activeModules = [],
  className = ""
}: Interactive3DSceneProps) => {
  const modules = [
    { id: "product", label: "Product", position: [-3, 1, -1], color: "#0080ff" },
    { id: "features", label: "Features", position: [3, 1, -1], color: "#00ff88" },
    { id: "tone", label: "Tone", position: [0, -2, -1], color: "#ff0080" },
  ];

  return (
    <div className={`w-full h-full ${className}`}>
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        style={{ background: 'transparent' }}
      >
        <Suspense fallback={null}>
          {/* Enhanced Lighting */}
          <ambientLight intensity={0.4} />
          <directionalLight position={[10, 10, 5]} intensity={0.8} />
          <pointLight position={[-10, -10, -10]} color="#00d4ff" intensity={0.6} />
          <pointLight position={[10, 10, 10]} color="#00ff88" intensity={0.4} />
          <spotLight 
            position={[0, 5, 0]} 
            angle={0.3} 
            penumbra={0.5} 
            intensity={0.5}
            color="#ff0080"
          />

          {/* Interactive Elements */}
          {showCore && (
            <Neural3DCore 
              isActive={activeModules.length > 0}
              onInteraction={onCoreInteraction}
            />
          )}
          
          {showModules && modules.map((module) => (
            <ContentModule3D
              key={module.id}
              position={module.position as [number, number, number]}
              label={module.label}
              isActive={activeModules.includes(module.id)}
              color={module.color}
              onClick={() => onModuleClick?.(module.id)}
            />
          ))}
          
          {showVisualization && (
            <SEOVisualization3D position={[5, 0, 2]} />
          )}

          {/* Controls */}
          <OrbitControls 
            enableZoom={false} 
            enablePan={false} 
            autoRotate 
            autoRotateSpeed={0.3}
            minPolarAngle={Math.PI / 3}
            maxPolarAngle={Math.PI / 1.5}
          />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default Interactive3DScene;
export { Neural3DCore, ContentModule3D, SEOVisualization3D };