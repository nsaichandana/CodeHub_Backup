import React, { useRef, useState } from 'react';
import './Astronaut3DContact.css';
import { Canvas, useFrame } from '@react-three/fiber';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { OrbitControls, useGLTF } from '@react-three/drei';
import * as THREE from 'three';


function Soldier() {
  const { scene, animations } = useGLTF('https://threejs.org/examples/models/gltf/Soldier.glb');
  const mixer = useRef<THREE.AnimationMixer>();
  const [isLoaded, setIsLoaded] = useState(false);

  React.useEffect(() => {
    if (scene && animations) {
      scene.scale.set(4, 4, 4);
      scene.position.set(0, 0, 0);
      scene.rotation.y = Math.PI;

      scene.traverse((child) => {
        if (child instanceof THREE.Mesh) {
          child.castShadow = true;
          child.receiveShadow = true;
          if (child.material) {
            child.material.roughness = 0.7;
            child.material.metalness = 0.2;
          }
        }
      });

      mixer.current = new THREE.AnimationMixer(scene);
      if (animations.length > 0) {
        const idleAction = mixer.current.clipAction(animations[0]);
        idleAction.play();
      }

      setIsLoaded(true);
    }
  }, [scene, animations]);

  useFrame((state, delta) => {
    if (mixer.current && isLoaded) {
      mixer.current.update(delta);
    }
  });

  return isLoaded ? <primitive object={scene} /> : null;
}

function Atmosphere() {
  const pointsRef = useRef<THREE.Points>(null);
  const particleCount = 3000;

  const positions = React.useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 200;
      pos[i * 3 + 1] = Math.random() * 50;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 200;
    }
    return pos;
  }, []);

  const velocities = React.useMemo(() => {
    const vel = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      vel[i * 3] = (Math.random() - 0.5) * 0.1;
      vel[i * 3 + 1] = Math.random() * 0.2 + 0.1;
      vel[i * 3 + 2] = (Math.random() - 0.5) * 0.1;
    }
    return vel;
  }, []);

  const scales = React.useMemo(() => {
    const scl = new Float32Array(particleCount);
    for (let i = 0; i < particleCount; i++) {
      scl[i] = Math.random();
    }
    return scl;
  }, []);

  useFrame((state) => {
    if (pointsRef.current) {
      const material = pointsRef.current.material as THREE.ShaderMaterial;
      material.uniforms.time.value = state.clock.elapsedTime * 0.5;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particleCount}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-velocity"
          count={particleCount}
          array={velocities}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-scale"
          count={particleCount}
          array={scales}
          itemSize={1}
        />
      </bufferGeometry>
      <shaderMaterial
        uniforms={{
          time: { value: 0 },
          size: { value: 2.0 }
        }}
        vertexShader={`
          uniform float time;
          uniform float size;
          attribute float scale;
          attribute vec3 velocity;
          varying float vAlpha;

          void main() {
            vAlpha = scale;
            vec3 pos = position + velocity * time;
            pos.y = mod(pos.y, 50.0);

            vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
            gl_PointSize = size * scale * (300.0 / -mvPosition.z);
            gl_Position = projectionMatrix * mvPosition;
          }
        `}
        fragmentShader={`
          varying float vAlpha;
          void main() {
            vec2 center = gl_PointCoord - 0.5;
            float dist = length(center);
            if(dist > 0.5) discard;

            float alpha = (1.0 - dist * 2.0) * vAlpha * 0.3;
            gl_FragColor = vec4(0.5, 0.8, 1.0, alpha);
          }
        `}
        transparent
        depthWrite={false}
      />
    </points>
  );
}

function SpiritParticles({ systems }: { systems: THREE.Points[] }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.children.forEach((child, index) => {
        const system = systems[index];
        if (system) {
          const life = system.userData.life - state.clock.getDelta();
          system.userData.life = life;

          if (life > 0) {
            const progress = life / system.userData.maxLife;
            const material = system.material as THREE.ShaderMaterial;
            material.uniforms.time.value = state.clock.elapsedTime - system.userData.startTime;
            material.uniforms.opacity.value = progress;
          } else {
            // Remove expired system
            groupRef.current!.remove(child);
          }
        }
      });
    }
  });

  return (
    <group ref={groupRef}>
      {systems.map((system, index) => (
        <primitive key={index} object={system} />
      ))}
    </group>
  );
}

function MagicCircles({ circles }: { circles: THREE.Mesh[] }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.children.forEach((child, index) => {
        const circle = circles[index];
        if (circle) {
          const life = circle.userData.life - state.clock.getDelta();
          circle.userData.life = life;

          if (life > 0) {
            const progress = life / circle.userData.maxLife;
            const material = circle.material as THREE.ShaderMaterial;
            material.uniforms.time.value = state.clock.elapsedTime - circle.userData.startTime;
            material.uniforms.opacity.value = progress;
            circle.scale.setScalar(2 - progress);
          } else {
            groupRef.current!.remove(child);
          }
        }
      });
    }
  });

  return (
    <group ref={groupRef}>
      {circles.map((circle, index) => (
        <primitive key={index} object={circle} />
      ))}
    </group>
  );
}

function EnergyTrails({ trails }: { trails: THREE.Mesh[] }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.children.forEach((child, index) => {
        const trail = trails[index];
        if (trail) {
          const life = trail.userData.life - delta;
          trail.userData.life = life;

          if (life > 0) {
            const progress = life / trail.userData.maxLife;
            trail.position.y += 8 * delta;
            const material = trail.material as THREE.MeshBasicMaterial;
            material.opacity = progress;
            trail.rotation.y += delta * 2;
          } else {
            groupRef.current!.remove(child);
          }
        }
      });
    }
  });

  return (
    <group ref={groupRef}>
      {trails.map((trail, index) => (
        <primitive key={index} object={trail} />
      ))}
    </group>
  );
}

function Environment() {
  return (
    <>
      {/* Sky */}
      <mesh>
        <sphereGeometry args={[500, 60, 40]} />
        <shaderMaterial
          uniforms={{
            topColor: { value: new THREE.Color(0x001122) },
            bottomColor: { value: new THREE.Color(0x000000) },
            offset: { value: 400 },
            exponent: { value: 0.6 }
          }}
          vertexShader={`
            varying vec3 vWorldPosition;
            void main() {
              vec4 worldPosition = modelMatrix * vec4(position, 1.0);
              vWorldPosition = worldPosition.xyz;
              gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
          `}
          fragmentShader={`
            uniform vec3 topColor;
            uniform vec3 bottomColor;
            uniform float offset;
            uniform float exponent;
            varying vec3 vWorldPosition;
            void main() {
              float h = normalize(vWorldPosition + offset).y;
              gl_FragColor = vec4(mix(bottomColor, topColor, max(pow(max(h, 0.0), exponent), 0.0)), 1.0);
            }
          `}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[200, 200, 100, 100]} />
        <meshStandardMaterial
          color={0x1a1a2e}
          roughness={0.8}
          metalness={0.3}
          transparent
          opacity={0.9}
        />
      </mesh>

      {/* Lighting */}
      <ambientLight intensity={0.8} color={0x404080} />
      <directionalLight
        position={[20, 30, 10]}
        intensity={3.5}
        castShadow
        shadow-mapSize-width={4096}
        shadow-mapSize-height={4096}
        shadow-camera-near={0.5}
        shadow-camera-far={100}
        shadow-camera-left={-50}
        shadow-camera-right={50}
        shadow-camera-top={50}
        shadow-camera-bottom={-50}
        shadow-bias={-0.0001}
      />
      <directionalLight position={[-15, 10, -10]} intensity={2.5} color={0x0088ff} />
      <directionalLight position={[8, 5, 15]} intensity={1.5} color={0xffaa44} />
      <pointLight position={[10, 5, 10]} intensity={2} distance={30} color={0x00ffff} />
      <pointLight position={[-10, 5, -10]} intensity={2} distance={30} color={0xff00ff} />
    </>
  );
}

function Scene({ spiritParticles, magicCircles, energyTrails }: {
  spiritParticles: THREE.Points[],
  magicCircles: THREE.Mesh[],
  energyTrails: THREE.Mesh[]
}) {
  return (
    <>
      <Environment />
      <Atmosphere />
      <Soldier />
      <SpiritParticles systems={spiritParticles} />
      <MagicCircles circles={magicCircles} />
      <EnergyTrails trails={energyTrails} />
      <OrbitControls
        enableDamping
        dampingFactor={0.05}
        target={[0, 2, 0]}
        maxPolarAngle={Math.PI * 0.8}
        minDistance={5}
        maxDistance={30}
      />
      <fog attach="fog" args={[0x000011, 0.01]} />
    </>
  );
}

export const Astronaut3DContact: React.FC = () => {
  const [spiritParticles, setSpiritParticles] = useState<THREE.Points[]>([]);
  const [magicCircles, setMagicCircles] = useState<THREE.Mesh[]>([]);
  const [energyTrails, setEnergyTrails] = useState<THREE.Mesh[]>([]);

  const releaseSpirit = () => {
    const soldierPosition = new THREE.Vector3(0, 0, 0);
    const currentTime = 0; // Will be set by the animation loop

    // Create spirit particles system
    const particleCount = 5000;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const velocities = new Float32Array(particleCount * 3);
    const scales = new Float32Array(particleCount);
    const lives = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = soldierPosition.x + (Math.random() - 0.5) * 4;
      positions[i * 3 + 1] = soldierPosition.y + Math.random() * 4;
      positions[i * 3 + 2] = soldierPosition.z + (Math.random() - 0.5) * 4;

      velocities[i * 3] = (Math.random() - 0.5) * 2;
      velocities[i * 3 + 1] = Math.random() * 12 + 8;
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 2;

      scales[i] = Math.random() * 0.5 + 0.5;
      lives[i] = Math.random() * 2 + 3;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('velocity', new THREE.BufferAttribute(velocities, 3));
    geometry.setAttribute('scale', new THREE.BufferAttribute(scales, 1));
    geometry.setAttribute('life', new THREE.BufferAttribute(lives, 1));

    const material = new THREE.ShaderMaterial({
      uniforms: {
        time: { value: 0.0 },
        size: { value: 80.0 },
        opacity: { value: 1.0 }
      },
      vertexShader: `
        uniform float time;
        uniform float size;
        attribute float scale;
        attribute vec3 velocity;
        attribute float life;
        varying float vLife;
        varying vec3 vColor;

        void main() {
          vLife = life;
          vec3 pos = position + velocity * time;

          float angle = time * 2.0 + position.x;
          pos.x += sin(angle) * 0.5;
          pos.z += cos(angle) * 0.5;

          vColor = mix(vec3(0.82, 0.0, 0.46), vec3(0.47, 0.0, 0.82), sin(time + position.x) * 0.5 + 0.5);

          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          gl_PointSize = size * scale * (1.0 / -mvPosition.z);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        uniform float opacity;
        varying float vLife;
        varying vec3 vColor;

        void main() {
          vec2 center = gl_PointCoord - 0.5;
          float dist = length(center);
          if(dist > 0.5) discard;

          float alpha = (1.0 - dist * 2.0) * vLife * opacity;
          gl_FragColor = vec4(vColor, alpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });

    const spiritSystem = new THREE.Points(geometry, material);
    spiritSystem.userData = {
      life: 5,
      maxLife: 5,
      startTime: currentTime
    };

    // Create magic circle
    const circleGeometry = new THREE.RingGeometry(2, 2.1, 64);
    const circleMaterial = new THREE.ShaderMaterial({
      uniforms: {
        time: { value: 0 },
        opacity: { value: 1 }
      },
      vertexShader: `
        uniform float time;
        varying vec2 vUv;
        void main() {
          vUv = uv;
          vec3 pos = position;
          pos.y += sin(time * 4.0 + position.x * 10.0) * 0.1;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
      `,
      fragmentShader: `
        uniform float time;
        uniform float opacity;
        varying vec2 vUv;
        void main() {
          float pulse = sin(time * 3.0) * 0.5 + 0.5;
          vec3 color = mix(vec3(0.82, 0.0, 0.46), vec3(0.47, 0.0, 0.82), pulse);
          gl_FragColor = vec4(color, opacity);
        }
      `,
      transparent: true,
      blending: THREE.AdditiveBlending
    });

    const magicCircle = new THREE.Mesh(circleGeometry, circleMaterial);
    magicCircle.position.copy(soldierPosition);
    magicCircle.position.y += 0.1;
    magicCircle.rotation.x = -Math.PI / 2;
    magicCircle.userData = {
      life: 3,
      maxLife: 3,
      startTime: currentTime
    };

    // Create energy trails
    const newTrails: THREE.Mesh[] = [];
    for (let i = 0; i < 8; i++) {
      const trailGeometry = new THREE.CylinderGeometry(0.05, 0.2, 10, 8);
      const trailMaterial = new THREE.MeshBasicMaterial({
        color: new THREE.Color().setHSL(0.78 + Math.random() * 0.22, 1, 0.7),
        transparent: true,
        opacity: 0.8
      });

      const trail = new THREE.Mesh(trailGeometry, trailMaterial);
      const angle = (i / 8) * Math.PI * 2;
      trail.position.copy(soldierPosition);
      trail.position.x += Math.cos(angle) * 3;
      trail.position.z += Math.sin(angle) * 3;
      trail.position.y += 2;

      trail.userData = {
        life: 2,
        maxLife: 2,
        angle: angle,
        startTime: currentTime
      };

      newTrails.push(trail);
    }

    setSpiritParticles(prev => [...prev, spiritSystem]);
    setMagicCircles(prev => [...prev, magicCircle]);
    setEnergyTrails(prev => [...prev, ...newTrails]);
  };

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      <Canvas
        camera={{ position: [0, 4, 12], fov: 60 }}
        gl={{
          antialias: true,
          alpha: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.2,
          outputColorSpace: THREE.SRGBColorSpace
        }}
        dpr={Math.min(window.devicePixelRatio, 2)}
        shadows
      >
        <Scene
          spiritParticles={spiritParticles}
          magicCircles={magicCircles}
          energyTrails={energyTrails}
        />
        <EffectComposer>
          <Bloom intensity={1.5} luminanceThreshold={0.1} luminanceSmoothing={0.9} />
        </EffectComposer>
      </Canvas>

      {/* Spirit Release Button */}
      <button
        onClick={releaseSpirit}
        className="spirit-button"
      >
        RELEASE SPIRIT
      </button>
    </div>
  );
};