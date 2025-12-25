import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere } from '@react-three/drei';

export function LensFlare() {
  const flareRef = useRef<any>();

  useFrame((state) => {
    if (flareRef.current) {
      flareRef.current.position.x = Math.sin(state.clock.elapsedTime * 0.5) * 2;
      flareRef.current.position.y = Math.cos(state.clock.elapsedTime * 0.3) * 1.5;
    }
  });

  return (
    <group ref={flareRef}>
      {/* Main flare */}
      <Sphere position={[0, 0, -2]} args={[0.1, 16, 16]}>
        <meshBasicMaterial color="#8b5cf6" transparent opacity={0.8} />
      </Sphere>

      {/* Secondary flares */}
      <Sphere position={[1, 0.5, -3]} args={[0.05, 8, 8]}>
        <meshBasicMaterial color="#a855f7" transparent opacity={0.6} />
      </Sphere>
      <Sphere position={[-0.8, -0.3, -2.5]} args={[0.03, 8, 8]}>
        <meshBasicMaterial color="#8b5cf6" transparent opacity={0.4} />
      </Sphere>
      <Sphere position={[0.6, -0.8, -3.5]} args={[0.04, 8, 8]}>
        <meshBasicMaterial color="#a855f7" transparent opacity={0.5} />
      </Sphere>
    </group>
  );
}