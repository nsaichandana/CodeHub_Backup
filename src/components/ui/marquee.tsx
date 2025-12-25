import { ReactNode } from 'react';

interface MarqueeProps {
  children: ReactNode;
  speed?: number;
  direction?: 'left' | 'right';
}

export function Marquee({ children, speed = 50, direction = 'left' }: MarqueeProps) {
  return (
    <div className="relative overflow-hidden bg-primary/5 border-y border-primary/20">
      <div
        className="flex whitespace-nowrap animate-marquee"
        style={{
          animationDuration: `${speed}s`,
          animationDirection: direction === 'right' ? 'reverse' : 'normal',
        }}
      >
        <div className="flex items-center gap-8 px-4 py-3">
          {children}
        </div>
        <div className="flex items-center gap-8 px-4 py-3">
          {children}
        </div>
      </div>
    </div>
  );
}