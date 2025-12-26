import React, { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { createNoise2D } from 'simplex-noise';

// Texture URLs
const textureUrls = {
  sky: "https://i.ibb.co/HC0vxMw/sky2.jpg",
  star: "https://i.ibb.co/NpJzwns/star.jpg",
  flare1: "https://i.ibb.co/TRsJ1tm/p1.png",
  flare2: "https://i.ibb.co/YQcTCRG/p2.png",
  flare3: "https://i.ibb.co/v1S8YW7/p7.png",
  planet1: "https://i.ibb.co/s1cZDnM/planet1.webp",
  planet2: "https://i.ibb.co/Lt5Kn7y/planet2.webp",
  planet3: "https://i.ibb.co/T8V57p4/planet3.webp",
};

// Load textures
const useTextures = () => {
  const textures = useLoader(THREE.TextureLoader, Object.values(textureUrls));
  const textureMap: { [key: string]: THREE.Texture } = {};
  Object.keys(textureUrls).forEach((key, index) => {
    const texture = textures[index];
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 16;
    textureMap[key] = texture;
  });
  return textureMap;
};

// Random point on sphere
const randomPointSphere = (radius: number) => {
  const theta = 2 * Math.PI * Math.random();
  const phi = Math.acos(2 * Math.random() - 1);
  const x = radius * Math.sin(phi) * Math.cos(theta);
  const y = radius * Math.sin(phi) * Math.sin(theta);
  const z = radius * Math.cos(phi);
  return new THREE.Vector3(x, y, z);
};

// Nucleus component
const Nucleus: React.FC<{ textures: { [key: string]: THREE.Texture } }> = ({ textures }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const noise = useMemo(() => createNoise2D(), []);
  const originalPositions = useRef<Float32Array>();
  const blobScale = 2;

  useEffect(() => {
    if (meshRef.current) {
      const geometry = meshRef.current.geometry as THREE.IcosahedronGeometry;
      originalPositions.current = new Float32Array(geometry.attributes.position.array);
    }
  }, []);

  useFrame(({ clock }) => {
    if (!meshRef.current || !originalPositions.current) return;

    const time = clock.getElapsedTime() * 1000;
    const animationStartTime3 = 6000;
    if (time < animationStartTime3) return;

    const animationEasing1 = Math.min(1, (time - animationStartTime3) / 2000);
    const positionAttribute = meshRef.current.geometry.attributes.position;

    for (let i = 0; i < positionAttribute.count; i++) {
      const x = originalPositions.current[i * 3];
      const y = originalPositions.current[i * 3 + 1];
      const z = originalPositions.current[i * 3 + 2];

      const length = Math.sqrt(x * x + y * y + z * z);
      const nx = x / length;
      const ny = y / length;
      const nz = z / length;

      const distance = 20 + noise(nx + time * 0.0001, ny + time * 0.0001) * blobScale * animationEasing1;

      positionAttribute.array[i * 3] = nx * distance;
      positionAttribute.array[i * 3 + 1] = ny * distance;
      positionAttribute.array[i * 3 + 2] = nz * distance;
    }
    positionAttribute.needsUpdate = true;
    meshRef.current.geometry.computeVertexNormals();
  });

  return (
    <mesh ref={meshRef} position={[0, 0, 0]}>
      <icosahedronGeometry args={[20, 28]} />
      <meshPhongMaterial map={textures.star} />
    </mesh>
  );
};

// Background Sphere
const BackgroundSphere: React.FC<{ textures: { [key: string]: THREE.Texture } }> = ({ textures }) => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(() => {
    if (meshRef.current) {
      // meshRef.current.rotation.x -= 0.006;
      // meshRef.current.rotation.y += 0.001;
    }
  });

  return (
    <mesh ref={meshRef} position={[0, 0, 0]}>
      <sphereGeometry args={[90, 50, 50]} />
      <meshBasicMaterial map={textures.sky} side={THREE.BackSide} />
    </mesh>
  );
};

// Point Particles
const PointParticles: React.FC<{
  size: number;
  total: number;
  transparent: boolean;
  max: number;
  min: number;
  pointY?: number;
  texture?: THREE.Texture;
}> = ({ size, total, transparent, max, min, pointY, texture }) => {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, originalY } = useMemo(() => {
    const positions = new Float32Array(total * 3);
    const originalY = new Float32Array(total);
    for (let i = 0; i < total; i++) {
      const point = randomPointSphere(THREE.MathUtils.randInt(max, min));
      const idx = i * 3;
      positions[idx] = point.x;
      positions[idx + 2] = point.z;
      if (pointY !== undefined) {
        positions[idx + 1] = pointY;
        originalY[i] = point.y;
      } else {
        positions[idx + 1] = point.y;
      }
    }
    return { positions, originalY };
  }, [total, max, min, pointY]);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('originalY', new THREE.BufferAttribute(originalY, 1));
    return geo;
  }, [positions, originalY]);

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        size={size}
        transparent={true}
        blending={transparent ? THREE.AdditiveBlending : THREE.NormalBlending}
        depthWrite={false}
        map={texture}
      />
    </points>
  );
};

// Animated Point Stars
const AnimatedPointStars: React.FC<{ textures: { [key: string]: THREE.Texture }; movingStarsRef: React.MutableRefObject<THREE.Points | null> }> = ({ textures, movingStarsRef }) => {
  const pointsRef = useRef<THREE.Points>(null);
  const total = 600;
  const max = 33;
  const min = 25;
  const pointY = 0;

  const { positions, originalY } = useMemo(() => {
    const positions = new Float32Array(total * 3);
    const originalY = new Float32Array(total);
    for (let i = 0; i < total; i++) {
      const point = randomPointSphere(THREE.MathUtils.randInt(max, min));
      const idx = i * 3;
      positions[idx] = point.x;
      positions[idx + 2] = point.z;
      positions[idx + 1] = pointY;
      originalY[i] = point.y;
    }
    return { positions, originalY };
  }, []);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('originalY', new THREE.BufferAttribute(originalY, 1));
    return geo;
  }, [positions, originalY]);

  useFrame(({ clock }) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.x -= 0.0003;
    const time = clock.getElapsedTime() * 1000;
    const posAttr = geometry.attributes.position;
    const origYAttr = geometry.attributes.originalY;

    // Initial Y animation
    if (time >= 6000) {
      for (let i = 0; i < total; i++) {
        const idx = i * 3;
        const currentY = posAttr.array[idx + 1];
        const targetY = origYAttr.array[i];
        const newY = currentY + (targetY - currentY) * 0.02;
        posAttr.array[idx + 1] = newY;
      }
    }

    // Expansion
    const expansionStartTime = 9000;
    const MAX_EXPANSION_DISTANCE = 95;
    if (time >= expansionStartTime && time < 20000) {
      for (let i = 0; i < total; i++) {
        const idx = i * 3;
        const x = posAttr.array[idx];
        const y = posAttr.array[idx + 1];
        const z = posAttr.array[idx + 2];
        const currentDistance = Math.sqrt(x * x + y * y + z * z);
        if (currentDistance < MAX_EXPANSION_DISTANCE) {
          const distanceRatio = currentDistance / MAX_EXPANSION_DISTANCE;
          const expansionFactor = 1 + 0.004 * (1 - distanceRatio);
          posAttr.array[idx] *= expansionFactor;
          posAttr.array[idx + 1] *= expansionFactor;
          posAttr.array[idx + 2] *= expansionFactor;
        }
      }
    }

    // Contraction
    const contractionStartTime = 20000;
    const contractionDuration = 8000;
    if (time >= contractionStartTime) {
      const timeSinceStart = time - contractionStartTime;
      const easing = Math.min(1, timeSinceStart / contractionDuration);
      for (let i = 0; i < total; i++) {
        const idx = i * 3;
        const x = posAttr.array[idx];
        const y = posAttr.array[idx + 1];
        const z = posAttr.array[idx + 2];
        const currentDistance = Math.sqrt(x * x + y * y + z * z);
        const originalRadius = THREE.MathUtils.randFloat(25, 33);
        const nx = x / currentDistance;
        const ny = y / currentDistance;
        const nz = z / currentDistance;
        const targetX = nx * originalRadius;
        const targetY = ny * originalRadius;
        const targetZ = nz * originalRadius;
        const speed = 0.01 * easing;
        posAttr.array[idx] += (targetX - x) * speed;
        posAttr.array[idx + 1] += (targetY - y) * speed;
        posAttr.array[idx + 2] += (targetZ - z) * speed;
      }
    }

    // Centering
    const centeringStartTime = 25000;
    const centeringDuration = 8000;
    if (time >= centeringStartTime) {
      const timeSinceStart = time - centeringStartTime;
      const easing = Math.min(1, timeSinceStart / centeringDuration);
      for (let i = 0; i < total; i++) {
        const idx = i * 3;
        const x = posAttr.array[idx];
        const y = posAttr.array[idx + 1];
        const z = posAttr.array[idx + 2];
        const speed = 0.01 * easing;
        posAttr.array[idx] += (0 - x) * speed;
        posAttr.array[idx + 1] += (0 - y) * speed;
        posAttr.array[idx + 2] += (0 - z) * speed;
      }
      if (pointsRef.current && pointsRef.current.material instanceof THREE.PointsMaterial) {
        pointsRef.current.material.opacity = 1 - easing;
        if (easing >= 1) {
          pointsRef.current.visible = false;
          if (movingStarsRef.current) {
            movingStarsRef.current.visible = true;
          }
        }
      }
    }

    posAttr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        size={3}
        transparent={true}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        map={textures.flare2}
      />
    </points>
  );
};

// Moving Stars
const MovingStars = React.forwardRef<THREE.Points, { textures: { [key: string]: THREE.Texture } }>(({ textures }, ref) => {
  const pointsRef = useRef<THREE.Points>(null);
  const totalStars = 5;

  const { positions, velocities, startPositions } = useMemo(() => {
    const positions = new Float32Array(totalStars * 3);
    const velocities = new Float32Array(totalStars);
    const startPositions = new Float32Array(totalStars * 3);
    for (let i = 0; i < totalStars; i++) {
      const radius = THREE.MathUtils.randFloat(200, 300);
      const point = randomPointSphere(radius);
      const idx = i * 3;
      positions[idx] = point.x;
      positions[idx + 1] = point.y;
      positions[idx + 2] = point.z;
      startPositions[idx] = point.x;
      startPositions[idx + 1] = point.y;
      startPositions[idx + 2] = point.z;
      velocities[i] = THREE.MathUtils.randInt(50, 400);
    }
    return { positions, velocities, startPositions };
  }, []);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('velocity', new THREE.BufferAttribute(velocities, 1));
    geo.setAttribute('startPosition', new THREE.BufferAttribute(startPositions, 3));
    return geo;
  }, [positions, velocities, startPositions]);

  useFrame(({ clock }) => {
    if (!pointsRef.current) return;
    const time = clock.getElapsedTime() * 1000;
    const animationStartTime6 = 15000;
    if (time < animationStartTime6) return;

    const movingStarsEasing = Math.min(1, (time - animationStartTime6) / 2000);
    const posAttr = geometry.attributes.position;
    const velAttr = geometry.attributes.velocity;
    const startAttr = geometry.attributes.startPosition;

    for (let i = 0; i < totalStars; i++) {
      const idx = i * 3;
      const moveAmount = movingStarsEasing * ((0 - posAttr.array[idx]) / velAttr.array[i]);
      posAttr.array[idx] += moveAmount;
      posAttr.array[idx + 1] += movingStarsEasing * ((0 - posAttr.array[idx + 1]) / velAttr.array[i]);
      posAttr.array[idx + 2] += movingStarsEasing * ((0 - posAttr.array[idx + 2]) / velAttr.array[i]);
      velAttr.array[i] -= 0.05 * movingStarsEasing;

      if (
        posAttr.array[idx] <= 2 && posAttr.array[idx] >= -2 &&
        posAttr.array[idx + 2] <= 2 && posAttr.array[idx + 2] >= -2
      ) {
        posAttr.array[idx] = startAttr.array[idx];
        posAttr.array[idx + 1] = startAttr.array[idx + 1];
        posAttr.array[idx + 2] = startAttr.array[idx + 2];
        velAttr.array[i] = 120;
      }
    }
    posAttr.needsUpdate = true;
    velAttr.needsUpdate = true;
  });

  return (
    <points ref={ref} geometry={geometry} visible={false}>
      <pointsMaterial
        size={14}
        transparent={true}
        opacity={0.8}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
});

// Main Scene Component
const Scene: React.FC = () => {
  const textures = useTextures();
  const movingStarsRef = useRef<THREE.Points>(null);

  return (
    <>
      <ambientLight intensity={1} />
      <directionalLight position={[0, 50, -20]} intensity={3} />
      <directionalLight position={[0, -20, -40]} intensity={1} />

      <Nucleus textures={textures} />
      <BackgroundSphere textures={textures} />

      {/* Distant small white stars */}
      <PointParticles size={0.5} total={200} transparent={true} max={130} min={130} texture={textures.flare2} />

      {/* Smaller orange stars */}
      <AnimatedPointStars textures={textures} movingStarsRef={movingStarsRef} />

      {/* Orange comet */}
      <PointParticles size={12} total={1} transparent={true} max={25} min={25} texture={textures.flare3} />

      {/* Planets */}
      <PointParticles size={9} total={1} transparent={false} max={60} min={40} texture={textures.planet1} />
      <PointParticles size={12} total={1} transparent={false} max={60} min={40} texture={textures.planet2} />
      <PointParticles size={12} total={1} transparent={false} max={60} min={40} texture={textures.planet3} />

      <MovingStars textures={textures} ref={movingStarsRef} />

      <OrbitControls
        autoRotate={true}
        autoRotateSpeed={1.5}
        maxDistance={350}
        minDistance={150}
        enablePan={false}
      />
    </>
  );
};

// Main Component
export const StarField3D: React.FC = () => {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 150], fov: 55, near: 0.01, far: 1000 }}
        gl={{ powerPreference: "high-performance", alpha: true, antialias: true, stencil: false }}
        onCreated={({ gl }) => {
          gl.setPixelRatio(window.devicePixelRatio);
        }}
      >
        <Scene />
      </Canvas>
    </div>
  );
};