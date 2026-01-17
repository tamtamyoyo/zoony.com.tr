import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sphere, OrbitControls } from "@react-three/drei";
import * as THREE from "three";

const GlobeCore = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  const pointsRef = useRef<THREE.Points>(null);
  const linesRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.002;
    }
    if (pointsRef.current) {
      pointsRef.current.rotation.y += 0.002;
    }
    if (linesRef.current) {
      linesRef.current.rotation.y += 0.002;
    }
  });

  // Create points for cities/ports
  const points = useMemo(() => {
    const positions = [];
    const cityCoords = [
      { lat: 41.0082, lng: 28.9784 }, // Istanbul
      { lat: 38.4237, lng: 27.1428 }, // Izmir
      { lat: 36.8121, lng: 34.6415 }, // Mersin
      { lat: 25.2048, lng: 55.2708 }, // Dubai
      { lat: 22.3193, lng: 114.1694 }, // Hong Kong
      { lat: 1.3521, lng: 103.8198 }, // Singapore
      { lat: 51.5074, lng: -0.1278 }, // London
      { lat: 40.7128, lng: -74.006 }, // New York
      { lat: 35.6762, lng: 139.6503 }, // Tokyo
      { lat: -33.8688, lng: 151.2093 }, // Sydney
      { lat: 31.2304, lng: 121.4737 }, // Shanghai
      { lat: 48.8566, lng: 2.3522 }, // Paris
    ];

    cityCoords.forEach((coord) => {
      const phi = (90 - coord.lat) * (Math.PI / 180);
      const theta = (coord.lng + 180) * (Math.PI / 180);
      const radius = 2.02;
      const x = -(radius * Math.sin(phi) * Math.cos(theta));
      const z = radius * Math.sin(phi) * Math.sin(theta);
      const y = radius * Math.cos(phi);
      positions.push(x, y, z);
    });

    return new Float32Array(positions);
  }, []);

  // Create shipping routes from Istanbul
  const routes = useMemo(() => {
    const istanbulCoord = { lat: 41.0082, lng: 28.9784 };
    const destinations = [
      { lat: 25.2048, lng: 55.2708 }, // Dubai
      { lat: 22.3193, lng: 114.1694 }, // Hong Kong
      { lat: 1.3521, lng: 103.8198 }, // Singapore
      { lat: 51.5074, lng: -0.1278 }, // London
      { lat: 40.7128, lng: -74.006 }, // New York
    ];

    const coordToVector = (coord: { lat: number; lng: number }, radius: number) => {
      const phi = (90 - coord.lat) * (Math.PI / 180);
      const theta = (coord.lng + 180) * (Math.PI / 180);
      return new THREE.Vector3(
        -(radius * Math.sin(phi) * Math.cos(theta)),
        radius * Math.cos(phi),
        radius * Math.sin(phi) * Math.sin(theta)
      );
    };

    return destinations.map((dest) => {
      const start = coordToVector(istanbulCoord, 2.05);
      const end = coordToVector(dest, 2.05);
      const mid = start.clone().add(end).multiplyScalar(0.5);
      mid.normalize().multiplyScalar(2.8);

      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      const points = curve.getPoints(50);
      return points;
    });
  }, []);

  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={1.5} color="#ffffff" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#E31837" />

      {/* Globe */}
      <Sphere ref={meshRef} args={[2, 64, 64]}>
        <meshPhongMaterial
          color="#1a1a1a"
          emissive="#E31837"
          emissiveIntensity={0.05}
          transparent
          opacity={0.9}
          wireframe={false}
        />
      </Sphere>

      {/* Wireframe overlay */}
      <Sphere args={[2.01, 32, 32]}>
        <meshBasicMaterial color="#E31837" wireframe transparent opacity={0.15} />
      </Sphere>

      {/* City points */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={points.length / 3}
            array={points}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial size={0.08} color="#E31837" sizeAttenuation transparent opacity={0.9} />
      </points>

      {/* Shipping routes */}
      <group ref={linesRef}>
        {routes.map((route, index) => (
          <line key={index}>
            <bufferGeometry>
              <bufferAttribute
                attach="attributes-position"
                count={route.length}
                array={new Float32Array(route.flatMap((p) => [p.x, p.y, p.z]))}
                itemSize={3}
              />
            </bufferGeometry>
            <lineBasicMaterial color="#E31837" transparent opacity={0.6} linewidth={2} />
          </line>
        ))}
      </group>

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.5}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={Math.PI / 1.5}
      />
    </>
  );
};

const Globe3D = () => {
  return (
    <div className="w-full h-[500px] lg:h-[600px]">
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
        <GlobeCore />
      </Canvas>
    </div>
  );
};

export default Globe3D;
