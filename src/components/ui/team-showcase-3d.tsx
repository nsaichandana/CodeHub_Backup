import { useState, useRef, useEffect, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Text, Html, OrbitControls } from '@react-three/drei';
import { Group, Vector3 } from 'three';
import { Github, Linkedin, Twitter, Mail } from 'lucide-react';

interface TeamMember {
  name: string;
  role: string;
  image: string;
  bio: string;
  github?: string;
  linkedin?: string;
  twitter?: string;
  email?: string;
}

interface TeamShowcase3DProps {
  members: TeamMember[];
}

function TeamCard({ member, orbitalData, onClick }: {
  member: TeamMember;
  orbitalData: { radius: number; angle: number; x: number; z: number; y: number };
  onClick: () => void;
}) {
  const meshRef = useRef<Group>(null);
  const { camera } = useThree();

  // Planet colors based on orbital position
  const planetColors = [
    '#8B4513', // Mercury-like (brown)
    '#DEB887', // Venus-like (beige)
    '#4169E1', // Earth-like (blue)
    '#CD5C5C', // Mars-like (red)
    '#DAA520', // Jupiter-like (golden)
    '#F4A460', // Saturn-like (sandy)
    '#87CEEB', // Uranus-like (sky blue)
    '#4682B4', // Neptune-like (steel blue)
  ];

  const planetColor = planetColors[Math.floor(orbitalData.radius / 3) % planetColors.length];

  useFrame((state) => {
    if (meshRef.current) {
      // Orbital motion - slowed down
      const time = state.clock.elapsedTime;
      const orbitalSpeed = 0.03 + (orbitalData.radius / 20) * 0.01; // Even slower for realism
      const currentAngle = orbitalData.angle + time * orbitalSpeed;

      const x = orbitalData.radius * Math.cos(currentAngle);
      const z = orbitalData.radius * Math.sin(currentAngle);
      const y = orbitalData.y + Math.sin(time * 0.3 + orbitalData.angle) * 0.1; // Very subtle bobbing

      meshRef.current.position.set(x, y, z);

      // Gentle rotation of the planet itself
      meshRef.current.rotation.y = time * 0.5;
    }
  });

  return (
    <group ref={meshRef} onClick={onClick}>
      {/* Planet Sphere */}
      <mesh>
        <sphereGeometry args={[0.8, 16, 16]} />
        <meshStandardMaterial
          color={planetColor}
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>

      {/* Atmosphere glow */}
      <mesh>
        <sphereGeometry args={[1.0, 16, 16]} />
        <meshBasicMaterial
          color={planetColor}
          transparent
          opacity={0.1}
        />
      </mesh>

      {/* Member info as floating text */}
      <Html position={[0, 1.5, 0]} center transform>
        <div style={{
          textAlign: 'center',
          background: 'rgba(0,0,0,0.8)',
          padding: '4px 8px',
          borderRadius: '6px',
          border: `1px solid ${planetColor}`,
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: '11px',
          fontWeight: 'bold',
          color: 'white',
          textShadow: '0 0 5px rgba(0,0,0,0.5)',
          whiteSpace: 'nowrap',
          backdropFilter: 'blur(5px)',
        }}>
          {member.name.split(' ')[0]}
        </div>
      </Html>

      {/* Role indicator */}
      <Html position={[0, -1.2, 0]} center transform>
        <div style={{
          textAlign: 'center',
          background: 'rgba(0,0,0,0.6)',
          padding: '2px 6px',
          borderRadius: '4px',
          fontFamily: 'Inter, sans-serif',
          fontSize: '9px',
          color: planetColor,
          textShadow: '0 0 3px rgba(0,0,0,0.5)',
          whiteSpace: 'nowrap',
        }}>
          {member.role.split(' ')[0]}
        </div>
      </Html>
    </group>
  );
}

function StarsBackground() {
  const starPositions = useMemo(() => {
    const positions = [];
    for (let i = 0; i < 1000; i++) {
      positions.push([
        (Math.random() - 0.5) * 200,
        (Math.random() - 0.5) * 100 + 50, // More stars above
        (Math.random() - 0.5) * 200,
      ]);
    }
    return new Float32Array(positions.flat());
  }, []);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={starPositions.length / 3}
          array={starPositions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.5}
        color="#ffffff"
        transparent
        opacity={0.8}
        sizeAttenuation={false}
      />
    </points>
  );
}

function ParticleSystem() {
  const particleCount = 50;
  const particlePositions = useMemo(() => {
    const positions = [];
    for (let i = 0; i < particleCount; i++) {
      const angle = (i / particleCount) * Math.PI * 2;
      const radius = 3 + Math.random() * 2;
      positions.push([
        Math.cos(angle) * radius,
        (Math.random() - 0.5) * 2,
        Math.sin(angle) * radius,
      ]);
    }
    return new Float32Array(positions.flat());
  }, []);

  const particleRef = useRef<Group>(null);

  useFrame((state) => {
    if (particleRef.current) {
      particleRef.current.rotation.y = state.clock.elapsedTime * 0.1;
    }
  });

  return (
    <group ref={particleRef}>
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particlePositions.length / 3}
            array={particlePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.1}
          color="#ffd700"
          transparent
          opacity={0.6}
          sizeAttenuation={true}
        />
      </points>
    </group>
  );
}

function CentralLogo() {
  return (
    <group>
      {/* Central Sun-like orb */}
      <mesh>
        <sphereGeometry args={[2.5, 32, 32]} />
        <meshStandardMaterial
          color="#ffd700"
          emissive="#ff6b35"
          emissiveIntensity={0.8}
          transparent
          opacity={0.95}
        />
      </mesh>

      {/* Corona effect */}
      <mesh>
        <sphereGeometry args={[3.2, 32, 32]} />
        <meshBasicMaterial
          color="#ff6b35"
          transparent
          opacity={0.1}
        />
      </mesh>

      {/* Solar flares */}
      {Array.from({ length: 8 }).map((_, i) => (
        <mesh key={i} rotation={[0, (i * Math.PI) / 4, 0]}>
          <coneGeometry args={[0.1, 4, 8]} />
          <meshBasicMaterial
            color="#ff6b35"
            transparent
            opacity={0.3}
          />
        </mesh>
      ))}

      {/* CodeHub text */}
      <Html position={[0, 0.2, 0]} center transform>
        <div style={{
          fontSize: '20px',
          fontFamily: 'JetBrains Mono, monospace',
          fontWeight: 'bold',
          color: '#ffffff',
          textShadow: '0 0 20px #ff6b35, 0 0 40px #ff6b35',
          textAlign: 'center',
          whiteSpace: 'nowrap',
          background: 'rgba(255, 107, 53, 0.2)',
          padding: '6px 12px',
          borderRadius: '12px',
          border: '2px solid rgba(255, 255, 255, 0.3)',
          backdropFilter: 'blur(10px)',
        }}>
          ☉ CodeHub ☉
        </div>
      </Html>
    </group>
  );
}

function Scene({ members, selectedMember, setSelectedMember }: {
  members: TeamMember[];
  selectedMember: TeamMember | null;
  setSelectedMember: (member: TeamMember | null) => void;
}) {
  const groupRef = useRef<Group>(null);

  // Calculate orbital positions
  const orbitalRadii = members.map((_, index) => {
    // Create multiple orbital rings with different radii
    const ring = Math.floor(index / 8) + 1; // 8 members per ring
    return 6 + ring * 3; // Increasing radius for each ring
  });

  const orbitalPositions = members.map((_, index) => {
    const radius = orbitalRadii[index];
    const angle = (index % 8) * (Math.PI * 2 / 8); // 8 positions per ring

    return {
      radius,
      angle,
      x: radius * Math.cos(angle),
      z: radius * Math.sin(angle),
      y: (Math.random() - 0.5) * 2 // Slight vertical variation
    };
  });

  return (
    <group ref={groupRef}>
      <ambientLight intensity={0.2} />
      <pointLight position={[0, 10, 0]} intensity={1.2} color="#ffffff" />
      <pointLight position={[10, 5, 10]} intensity={0.6} color="#8b5cf6" />
      <pointLight position={[-10, 5, -10]} intensity={0.4} color="#06b6d4" />

      {/* Space Background */}
      <StarsBackground />

      {/* Orbital Paths */}
      {Array.from(new Set(orbitalRadii)).map((radius, ringIndex) => (
        <mesh key={`orbit-${ringIndex}`} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[radius - 0.02, radius + 0.02, 128]} />
          <meshBasicMaterial
            color="#60a5fa"
            transparent
            opacity={0.15}
            side={2}
          />
        </mesh>
      ))}

      {/* Central CodeHub Logo */}
      <CentralLogo />

      {/* Particle effects around the sun */}
      <ParticleSystem />

      {members.map((member, index) => (
        <TeamCard
          key={member.name}
          member={member}
          orbitalData={orbitalPositions[index]}
          onClick={() => setSelectedMember(selectedMember?.name === member.name ? null : member)}
        />
      ))}

      {/* Selected member modal */}
      {selectedMember && (
        <Html center>
          <div style={{
            position: 'fixed',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            background: 'rgba(15, 15, 35, 0.95)',
            backdropFilter: 'blur(20px)',
            border: '1px solid hsl(320 100% 70% / 0.3)',
            borderRadius: '16px',
            padding: '24px',
            maxWidth: '400px',
            zIndex: 1000,
            color: 'white',
          }}>
            <div style={{ textAlign: 'center', marginBottom: '16px' }}>
              <img
                src={selectedMember.image}
                alt={selectedMember.name}
                style={{
                  width: '80px',
                  height: '80px',
                  borderRadius: '50%',
                  border: '3px solid hsl(320 100% 70%)',
                  marginBottom: '12px',
                }}
              />
              <h3 style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: '20px',
                fontWeight: 'bold',
                marginBottom: '4px',
              }}>
                {selectedMember.name}
              </h3>
              <p style={{
                color: 'hsl(320 100% 70%)',
                fontSize: '14px',
                marginBottom: '12px',
              }}>
                {selectedMember.role}
              </p>
              <p style={{
                fontSize: '14px',
                lineHeight: '1.5',
                marginBottom: '16px',
              }}>
                {selectedMember.bio}
              </p>
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
                {selectedMember.github && (
                  <a href={selectedMember.github} target="_blank" rel="noopener noreferrer"
                     style={{ color: 'hsl(320 100% 70%)', fontSize: '18px' }}>
                    <Github />
                  </a>
                )}
                {selectedMember.linkedin && (
                  <a href={selectedMember.linkedin} target="_blank" rel="noopener noreferrer"
                     style={{ color: 'hsl(320 100% 70%)', fontSize: '18px' }}>
                    <Linkedin />
                  </a>
                )}
                {selectedMember.twitter && (
                  <a href={selectedMember.twitter} target="_blank" rel="noopener noreferrer"
                     style={{ color: 'hsl(320 100% 70%)', fontSize: '18px' }}>
                    <Twitter />
                  </a>
                )}
                {selectedMember.email && (
                  <a href={`mailto:${selectedMember.email}`}
                     style={{ color: 'hsl(320 100% 70%)', fontSize: '18px' }}>
                    <Mail />
                  </a>
                )}
              </div>
            </div>
            <button
              onClick={() => setSelectedMember(null)}
              style={{
                position: 'absolute',
                top: '12px',
                right: '12px',
                background: 'none',
                border: 'none',
                color: 'white',
                fontSize: '20px',
                cursor: 'pointer',
              }}
            >
              ×
            </button>
          </div>
        </Html>
      )}
    </group>
  );
}

export function TeamShowcase3D({ members }: TeamShowcase3DProps) {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

  return (
    <div className="w-full h-[600px] relative">
      <Canvas
        camera={{ position: [0, 25, 0], fov: 45 }} // Top-down view
        style={{ background: 'radial-gradient(ellipse at center, #0f0f23 0%, #000000 100%)' }}
      >
        <OrbitControls
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          minDistance={8}
          maxDistance={35}
          maxPolarAngle={Math.PI / 2.2} // Limit to mostly top-down view
          autoRotate={!selectedMember}
          autoRotateSpeed={0.2} // Slower auto-rotation
        />
        <Scene
          members={members}
          selectedMember={selectedMember}
          setSelectedMember={setSelectedMember}
        />
      </Canvas>

      {/* Instructions */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-center">
        <p className="text-muted-foreground text-sm font-mono">
          🌌 Click on any planet to meet our team members • Drag to explore the CodeHub solar system 🌌
        </p>
      </div>
    </div>
  );
}