import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import * as THREE from "three";

function PlanetMesh() {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.002;
    }
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[1.5, 64, 64]} />
      <meshStandardMaterial 
        color="#8B4513" // Brown dwarf color
        emissive="#3d1e0a"
        emissiveIntensity={0.2}
        roughness={0.7}
      />
    </mesh>
  );
}

function Rings() {
  const groupRef = useRef<THREE.Group>(null);
  
  // Create many rings to simulate the massive system
  // J1407b has about 37 rings, creating a procedural representation
  const ringsData = useMemo(() => {
    const rings = [];
    // Start far out to simulate the massive scale (gap between planet and first ring)
    for (let i = 0; i < 40; i++) {
      const radius = 3 + (i * 0.4) + (Math.random() * 0.2); 
      const width = 0.1 + Math.random() * 0.3;
      const opacity = 0.3 + Math.random() * 0.5;
      const color = new THREE.Color().setHSL(0.08 + Math.random() * 0.05, 0.8, 0.5); // Orange/Brown hues
      rings.push({ radius, width, opacity, color });
    }
    return rings;
  }, []);

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.z += 0.0005; // Slow ring rotation
      groupRef.current.rotation.x = Math.PI / 6; // Tilt the rings
    }
  });

  return (
    <group ref={groupRef}>
      {ringsData.map((ring, idx) => (
        <mesh key={idx} rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[ring.radius, ring.radius + ring.width, 64]} />
          <meshBasicMaterial 
            color={ring.color} 
            transparent 
            opacity={ring.opacity} 
            side={THREE.DoubleSide} 
          />
        </mesh>
      ))}
    </group>
  );
}

export function J1407bScene() {
  return (
    <div className="w-full h-full bg-black">
      <Canvas camera={{ position: [15, 10, 15], fov: 45 }}>
        <ambientLight intensity={0.2} />
        <pointLight position={[50, 20, 30]} intensity={1.5} color="#ffdcb4" />
        <pointLight position={[-20, -10, -10]} intensity={0.5} color="#4c6ef5" />
        
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        
        <PlanetMesh />
        <Rings />
        
        <OrbitControls 
          enablePan={false} 
          minDistance={5} 
          maxDistance={40} 
          autoRotate 
          autoRotateSpeed={0.5}
        />
      </Canvas>
      
      <div className="absolute bottom-6 left-6 pointer-events-none">
        <h2 className="text-white font-display text-4xl font-bold tracking-tighter drop-shadow-lg">
          J1407b
        </h2>
        <p className="text-primary font-mono text-sm tracking-widest mt-1">
          "SUPER SATURN" SYSTEM
        </p>
      </div>
      
      <div className="absolute top-6 right-6 pointer-events-none text-right">
        <div className="text-xs text-gray-400 font-mono">RING DIAMETER</div>
        <div className="text-white font-bold text-xl">180 MILLION KM</div>
        <div className="text-xs text-gray-400 font-mono mt-2">MASS</div>
        <div className="text-white font-bold text-xl">20 x JUPITER</div>
      </div>
    </div>
  );
}
