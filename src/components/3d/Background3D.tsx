import { Canvas } from '@react-three/fiber';
import { Points, PointMaterial, Sphere, Box, Torus, Float } from '@react-three/drei';
import { useRef, useMemo } from 'react';
import { Points as ThreePoints, Group } from 'three';
import { useFrame } from '@react-three/fiber';
import { LensFlare } from './LensFlare';

function Stars() {
  const mainStarsRef = useRef<ThreePoints>(null);
  const smallStarsRef = useRef<ThreePoints>(null);

  const mainStars = useMemo(() => {
    const count = 2000;
    const positions = new Float32Array(count * 3);

    for (let i = 0; i < count * 3; i++) {
      positions[i] = (Math.random() - 0.5) * 30;
    }

    return positions;
  }, []);

  const smallStars = useMemo(() => {
    const count = 1500;
    const positions = new Float32Array(count * 3);

    for (let i = 0; i < count * 3; i++) {
      positions[i] = (Math.random() - 0.5) * 35;
    }

    return positions;
  }, []);

  useFrame((state) => {
    if (mainStarsRef.current) {
      mainStarsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.02) * 0.1;
      mainStarsRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.03) * 0.1;
    }
    if (smallStarsRef.current) {
      smallStarsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.015) * 0.05;
      smallStarsRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.025) * 0.05;
    }
  });

  return (
    <group>
      <Points ref={mainStarsRef} positions={mainStars} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#8b5cf6"
          size={0.05}
          sizeAttenuation={true}
          depthWrite={false}
          opacity={0.8}
        />
      </Points>
      <Points ref={smallStarsRef} positions={smallStars} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#a855f7"
          size={0.02}
          sizeAttenuation={true}
          depthWrite={false}
          opacity={0.4}
        />
      </Points>
    </group>
  );
}

function AstronomicalElements() {
  const telescopeRef = useRef<Group>(null);

  useFrame((state) => {
    if (telescopeRef.current) {
      telescopeRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.1) * 0.1;
    }
  });

  return (
    <group>
      {/* Telescope */}
      <Float speed={1} rotationIntensity={0.3} floatIntensity={0.8}>
        <group ref={telescopeRef} position={[-10, -6, -12]}>
          {/* Telescope body */}
          <Box position={[0, 0, 0]} args={[0.1, 2, 0.1]}>
            <meshStandardMaterial color="#6b7280" transparent opacity={0.4} />
          </Box>
          {/* Telescope lens */}
          <Sphere position={[0, 1, 0]} args={[0.15, 16, 16]}>
            <meshStandardMaterial
              color="#8b5cf6"
              transparent
              opacity={0.6}
              emissive="#8b5cf6"
              emissiveIntensity={0.2}
            />
          </Sphere>
          {/* Telescope mount */}
          <Box position={[0, -1.2, 0]} args={[0.3, 0.1, 0.3]}>
            <meshStandardMaterial color="#4b5563" transparent opacity={0.3} />
          </Box>
        </group>
      </Float>
    </group>
  );
}

function FloatingGeometries() {
  const groupRef = useRef<Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.08;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.03) * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={2} rotationIntensity={1} floatIntensity={1.5}>
        <Sphere position={[-8, 3, -5]} args={[0.4, 16, 16]}>
          <meshStandardMaterial color="#06b6d4" transparent opacity={0.2} />
        </Sphere>
      </Float>

      <Float speed={1.5} rotationIntensity={1.5} floatIntensity={1}>
        <Box position={[6, -2, -8]} args={[0.8, 0.8, 0.8]}>
          <meshStandardMaterial color="#8b5cf6" transparent opacity={0.15} />
        </Box>
      </Float>

      <Float speed={2.5} rotationIntensity={1} floatIntensity={0.8}>
        <Torus position={[-4, -4, -6]} args={[0.6, 0.2, 16, 32]}>
          <meshStandardMaterial color="#a855f7" transparent opacity={0.2} />
        </Torus>
      </Float>

      <Float speed={1} rotationIntensity={2} floatIntensity={1.8}>
        <Sphere position={[8, 5, -7]} args={[0.25, 12, 12]}>
          <meshStandardMaterial color="#8b5cf6" transparent opacity={0.3} />
        </Sphere>
      </Float>
    </group>
  );
}

export function Background3D() {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas camera={{ position: [0, 0, 8], fov: 60 }}>
        <ambientLight intensity={0.1} />
        <pointLight position={[10, 10, 10]} intensity={0.3} color="#22c55e" />
        <pointLight position={[-10, -10, -10]} intensity={0.2} color="#06b6d4" />
        <Stars />
        <AstronomicalElements />
        <FloatingGeometries />
        <LensFlare />
      </Canvas>
    </div>
  );
}