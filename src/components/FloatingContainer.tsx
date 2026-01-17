import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";

const Container3D = () => {
  const containerRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (containerRef.current) {
      containerRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.2;
      containerRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.15;
    }
  });

  return (
    <group ref={containerRef}>
      {/* Main container body */}
      <RoundedBox args={[2.4, 1, 1]} radius={0.05} position={[0, 0, 0]}>
        <meshPhongMaterial color="#E31837" shininess={100} />
      </RoundedBox>
      
      {/* Container ridges */}
      {Array.from({ length: 8 }).map((_, i) => (
        <RoundedBox
          key={i}
          args={[0.02, 1, 1]}
          radius={0.01}
          position={[-1.1 + i * 0.3, 0, 0.01]}
        >
          <meshPhongMaterial color="#cc1230" />
        </RoundedBox>
      ))}
      
      {/* Container front */}
      <RoundedBox args={[0.1, 0.8, 0.8]} radius={0.02} position={[1.2, 0, 0]}>
        <meshPhongMaterial color="#aa1020" />
      </RoundedBox>
    </group>
  );
};

const FloatingContainer = () => {
  return (
    <div className="w-full h-[200px]">
      <Canvas camera={{ position: [3, 2, 3], fov: 40 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[5, 5, 5]} intensity={1} />
        <pointLight position={[-5, -5, -5]} intensity={0.3} color="#E31837" />
        <Container3D />
      </Canvas>
    </div>
  );
};

export default FloatingContainer;
