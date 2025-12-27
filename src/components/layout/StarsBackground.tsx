import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

function StarField({ count = 1000, color = "#ffffff", size = 0.02, radius = 50 }) {
    const points = useRef<THREE.Points>(null);

    const positions = useMemo(() => {
        const positions = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
            const r = radius * Math.cbrt(Math.random());
            const theta = Math.random() * 2 * Math.PI;
            const phi = Math.acos(2 * Math.random() - 1);

            positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
            positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
            positions[i * 3 + 2] = r * Math.cos(phi);
        }
        return positions;
    }, [count, radius]);

    useFrame((state, delta) => {
        if (points.current) {
            points.current.rotation.x -= delta / 30;
            points.current.rotation.y -= delta / 40;
        }
    });

    return (
        <group rotation={[0, 0, Math.PI / 4]}>
            <Points ref={points} positions={positions} stride={3} frustumCulled={false}>
                <PointMaterial
                    transparent
                    color={color}
                    size={size}
                    sizeAttenuation={true}
                    depthWrite={false}
                    blending={THREE.AdditiveBlending}
                />
            </Points>
        </group>
    );
}

export function StarsBackground() {
    return (
        <div className="fixed inset-0 -z-50 bg-[#050505]">
            <div className="absolute inset-0 bg-gradient-to-tr from-violet-950/20 via-transparent to-fuchsia-950/20" />
            <Canvas camera={{ position: [0, 0, 1] }}>
                <StarField count={2000} radius={4} size={0.015} />
                <StarField count={1000} radius={3} size={0.02} color="#cc88ff" />
            </Canvas>
        </div>
    );
}
