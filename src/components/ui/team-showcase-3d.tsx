import { useState, useRef, useEffect } from 'react';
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

function TeamCard({ member, position, rotation, onClick }: {
  member: TeamMember;
  position: Vector3;
  rotation: [number, number, number];
  onClick: () => void;
}) {
  const meshRef = useRef<Group>(null);
  const { camera } = useThree();

  useFrame(() => {
    if (meshRef.current) {
      // Make cards face the camera
      meshRef.current.lookAt(camera.position);
    }
  });

  return (
    <group ref={meshRef} position={position} rotation={rotation} onClick={onClick}>
      {/* Card Background */}
      <mesh>
        <planeGeometry args={[3, 4]} />
        <meshStandardMaterial
          color="#0f0f23"
          transparent
          opacity={0.9}
          roughness={0.1}
          metalness={0.1}
        />
      </mesh>

      {/* Image */}
      <Html
        position={[0, 0.8, 0.01]}
        transform
        occlude
        style={{
          width: '120px',
          height: '120px',
          borderRadius: '50%',
          overflow: 'hidden',
          border: '3px solid hsl(320 100% 70%)',
        }}
      >
        <img
          src={member.image}
          alt={member.name}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </Html>

      {/* Name */}
      <Html position={[0, -0.2, 0.01]} center transform>
        <div style={{
          textAlign: 'center',
          color: 'white',
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: '14px',
          fontWeight: 'bold',
        }}>
          {member.name}
        </div>
      </Html>

      {/* Role */}
      <Html position={[0, -0.6, 0.01]} center transform>
        <div style={{
          textAlign: 'center',
          color: 'hsl(320 100% 70%)',
          fontFamily: 'Inter, sans-serif',
          fontSize: '12px',
          fontWeight: '500',
        }}>
          {member.role}
        </div>
      </Html>

      {/* Social Icons */}
      <Html position={[0, -1.2, 0.01]} center transform>
        <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
          {member.github && (
            <a href={member.github} target="_blank" rel="noopener noreferrer"
               style={{ color: 'hsl(320 100% 70%)', fontSize: '16px' }}>
              <Github />
            </a>
          )}
          {member.linkedin && (
            <a href={member.linkedin} target="_blank" rel="noopener noreferrer"
               style={{ color: 'hsl(320 100% 70%)', fontSize: '16px' }}>
              <Linkedin />
            </a>
          )}
          {member.twitter && (
            <a href={member.twitter} target="_blank" rel="noopener noreferrer"
               style={{ color: 'hsl(320 100% 70%)', fontSize: '16px' }}>
              <Twitter />
            </a>
          )}
          {member.email && (
            <a href={`mailto:${member.email}`}
               style={{ color: 'hsl(320 100% 70%)', fontSize: '16px' }}>
              <Mail />
            </a>
          )}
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

  useFrame((state) => {
    if (groupRef.current && !selectedMember) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.05; // Slower rotation when not interacting
    }
  });

  // Calculate positions on a sphere
  const radius = Math.max(8, members.length * 0.5);
  const positions = members.map((_, index) => {
    const phi = Math.acos(-1 + (2 * index) / members.length);
    const theta = Math.sqrt(members.length * Math.PI) * phi;

    return new Vector3(
      radius * Math.cos(theta) * Math.sin(phi),
      radius * Math.cos(phi),
      radius * Math.sin(theta) * Math.sin(phi)
    );
  });

  return (
    <group ref={groupRef}>
      <ambientLight intensity={0.4} />
      <pointLight position={[10, 10, 10]} intensity={0.8} color="#8b5cf6" />
      <pointLight position={[-10, -10, -10]} intensity={0.6} color="#06b6d4" />

      {members.map((member, index) => (
        <TeamCard
          key={member.name}
          member={member}
          position={positions[index]}
          rotation={[0, 0, 0]}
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
        camera={{ position: [0, 0, 15], fov: 60 }}
        style={{ background: 'transparent' }}
      >
        <OrbitControls
          enablePan={false}
          enableZoom={true}
          enableRotate={true}
          minDistance={10}
          maxDistance={25}
          autoRotate={!selectedMember}
          autoRotateSpeed={0.5}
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
          Click on any team member to learn more • Drag to rotate view
        </p>
      </div>
    </div>
  );
}