import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

interface FloatingShape3DProps {
  shape: "box" | "sphere" | "octahedron" | "torus";
  color?: string;
  size?: number;
  speed?: number;
  distort?: number;
}

const Shape = ({ shape, color = "#E31837", size = 1, speed = 1, distort = 0.3 }: FloatingShape3DProps) => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * speed * 0.5) * 0.2;
      meshRef.current.rotation.y += 0.005 * speed;
    }
  });

  const getGeometry = () => {
    switch (shape) {
      case "box":
        return <boxGeometry args={[size, size, size]} />;
      case "sphere":
        return <sphereGeometry args={[size * 0.6, 32, 32]} />;
      case "octahedron":
        return <octahedronGeometry args={[size * 0.7]} />;
      case "torus":
        return <torusGeometry args={[size * 0.5, size * 0.2, 16, 32]} />;
      default:
        return <boxGeometry args={[size, size, size]} />;
    }
  };

  return (
    <Float speed={speed} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh ref={meshRef}>
        {getGeometry()}
        <MeshDistortMaterial
          color={color}
          roughness={0.2}
          metalness={0.8}
          distort={distort}
          speed={2}
        />
      </mesh>
    </Float>
  );
};

interface FloatingIcon3DProps {
  shape?: "box" | "sphere" | "octahedron" | "torus";
  color?: string;
  size?: number;
  className?: string;
}

const FloatingIcon3D = ({ 
  shape = "octahedron", 
  color = "#E31837", 
  size = 1,
  className = "" 
}: FloatingIcon3DProps) => {
  return (
    <div className={`w-full h-full ${className}`}>
      <Canvas
        camera={{ position: [0, 0, 4], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <pointLight position={[-5, -5, -5]} intensity={0.5} color="#E31837" />
        <Shape shape={shape} color={color} size={size} />
      </Canvas>
    </div>
  );
};

export default FloatingIcon3D;