import { useEffect, useState } from 'react';

interface TrailPoint {
  x: number;
  y: number;
  id: number;
}

export function CursorTrail() {
  const [trail, setTrail] = useState<TrailPoint[]>([]);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    let trailId = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const newPoint = { x: e.clientX, y: e.clientY, id: trailId++ };
      setMousePos({ x: e.clientX, y: e.clientY });

      setTrail(prev => {
        const newTrail = [newPoint, ...prev.slice(0, 19)]; // Keep last 20 points
        return newTrail;
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 hidden md:block">
      {trail.map((point, index) => (
        <div
          key={point.id}
          className="absolute w-2 h-2 bg-primary rounded-full opacity-60 animate-pulse"
          style={{
            left: point.x - 4,
            top: point.y - 4,
            opacity: (20 - index) / 20 * 0.6,
            transform: `scale(${(20 - index) / 20})`,
            transition: 'all 0.1s ease-out',
          }}
        />
      ))}
    </div>
  );
}