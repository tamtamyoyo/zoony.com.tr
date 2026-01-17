import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

interface CargoBoxProps {
  position: [number, number, number];
  size?: number;
  color?: string;
  rotationSpeed?: number;
}

const CargoBox = ({ position, size = 1, color = "#E31837", rotationSpeed = 0.5 }: CargoBoxProps) => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.005 * rotationSpeed;
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.3} floatIntensity={1.5}>
      <mesh ref={meshRef} position={position}>
        <boxGeometry args={[size, size * 0.8, size * 0.6]} />
        <meshStandardMaterial 
          color={color} 
          roughness={0.3} 
          metalness={0.6}
        />
        {/* Container stripes */}
        <mesh position={[0, 0, size * 0.301]}>
          <planeGeometry args={[size * 0.9, size * 0.05]} />
          <meshStandardMaterial color="#ffffff" roughness={0.5} />
        </mesh>
        <mesh position={[0, size * 0.2, size * 0.301]}>
          <planeGeometry args={[size * 0.9, size * 0.05]} />
          <meshStandardMaterial color="#ffffff" roughness={0.5} />
        </mesh>
        <mesh position={[0, -size * 0.2, size * 0.301]}>
          <planeGeometry args={[size * 0.9, size * 0.05]} />
          <meshStandardMaterial color="#ffffff" roughness={0.5} />
        </mesh>
      </mesh>
    </Float>
  );
};

const Pallet = ({ position }: { position: [number, number, number] }) => {
  const meshRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.2;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={1}>
      <group ref={meshRef} position={position}>
        {/* Pallet base */}
        <mesh position={[0, -0.3, 0]}>
          <boxGeometry args={[1.2, 0.15, 0.8]} />
          <meshStandardMaterial color="#8B4513" roughness={0.8} />
        </mesh>
        {/* Stacked boxes */}
        <mesh position={[-0.25, 0.1, 0]}>
          <boxGeometry args={[0.5, 0.5, 0.4]} />
          <meshStandardMaterial color="#D4AF37" roughness={0.4} metalness={0.3} />
        </mesh>
        <mesh position={[0.25, 0.1, 0]}>
          <boxGeometry args={[0.5, 0.5, 0.4]} />
          <meshStandardMaterial color="#D4AF37" roughness={0.4} metalness={0.3} />
        </mesh>
        <mesh position={[0, 0.5, 0]}>
          <boxGeometry args={[0.6, 0.4, 0.4]} />
          <meshStandardMaterial color="#E31837" roughness={0.3} metalness={0.5} />
        </mesh>
      </group>
    </Float>
  );
};

const FloatingCargo3D = () => {
  return (
    <div className="absolute inset-0 pointer-events-none z-5">
      <Canvas
        camera={{ position: [0, 0, 10], fov: 50 }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.6} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#ffffff" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#E31837" />
        <directionalLight position={[5, 5, 5]} intensity={0.8} />

        {/* Main containers */}
        <CargoBox position={[-5, 2, -2]} size={1.2} color="#E31837" rotationSpeed={0.4} />
        <CargoBox position={[5, -1.5, -3]} size={0.9} color="#1a365d" rotationSpeed={0.6} />
        <CargoBox position={[-4, -2.5, -1]} size={0.7} color="#D4AF37" rotationSpeed={0.3} />
        <CargoBox position={[4.5, 2.5, -2]} size={0.8} color="#E31837" rotationSpeed={0.5} />
        
        {/* Pallets */}
        <Pallet position={[6, 0, -4]} />
        <Pallet position={[-6, -0.5, -3]} />
      </Canvas>
    </div>
  );
};

export default FloatingCargo3D;
