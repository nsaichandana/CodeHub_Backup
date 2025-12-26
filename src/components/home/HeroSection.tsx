import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Terminal, Sparkles } from "lucide-react";
import { useMultiParallax } from "@/hooks/useParallax";
import { Typewriter } from "@/components/ui/typewriter";
import { StarField3D } from "@/components/3d/StarField3D";
import { useEffect, useRef } from "react";

export function HeroSection() {
  const { offsets, mousePos } = useMultiParallax([0.1, 0.3, 0.5, 0.8, 1.2]);
  const bannerRef = useRef<HTMLDivElement>(null);
  const hasInteracted = useRef(false);

  useEffect(() => {
    const hideBanner = () => {
      if (!hasInteracted.current && bannerRef.current) {
        bannerRef.current.style.opacity = "0";
        bannerRef.current.style.transition = "opacity 0.5s ease";
        setTimeout(() => {
          if (bannerRef.current) bannerRef.current.remove();
        }, 500);
        hasInteracted.current = true;
      }
    };

    window.addEventListener("wheel", hideBanner, { once: true });
    window.addEventListener("pointerdown", hideBanner, { once: true });

    return () => {
      window.removeEventListener("wheel", hideBanner);
      window.removeEventListener("pointerdown", hideBanner);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <StarField3D />

      {/* Banner */}
      <div ref={bannerRef} className="fixed top-0 left-0 w-full p-4 bg-black/40 backdrop-blur-sm text-white text-center font-sans text-base z-10 border-b border-white/20">
        You can zoom in and click and drag to explore the scene.
      </div>

      {/* Multiple Parallax Layers */}
      <div className="absolute inset-0 grid-pattern opacity-30" />

      {/* Layer 1 - Slow moving background */}
      <div
        className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl"
        style={{
          transform: `translateY(${offsets[0]}px) translateX(${mousePos.x * 10}px) translateZ(${mousePos.y * 5}px)`,
          transformStyle: 'preserve-3d'
        }}
      />

      {/* Layer 2 - Medium speed */}
      <div
        className="absolute top-1/3 right-1/3 w-[400px] h-[400px] bg-accent/8 rounded-full blur-2xl"
        style={{
          transform: `translateY(${offsets[1]}px) translateX(${mousePos.x * -15}px) translateZ(${mousePos.y * -8}px)`,
          transformStyle: 'preserve-3d'
        }}
      />

      {/* Layer 3 - Fast moving */}
      <div
        className="absolute bottom-1/4 left-1/3 w-[300px] h-[300px] bg-primary/12 rounded-full blur-xl animate-float"
        style={{
          transform: `translateY(${offsets[2]}px) translateX(${mousePos.x * 25}px) translateZ(${mousePos.y * 12}px)`,
          transformStyle: 'preserve-3d'
        }}
      />

      {/* Layer 4 - Very fast */}
      <div
        className="absolute top-1/2 right-1/4 w-[200px] h-[200px] bg-accent/15 rounded-full blur-lg animate-float"
        style={{
          transform: `translateY(${offsets[3]}px) translateX(${mousePos.x * -30}px) translateZ(${mousePos.y * -15}px)`,
          animationDelay: "-2s",
          transformStyle: 'preserve-3d'
        }}
      />

      {/* Layer 5 - Extreme speed for dramatic effect */}
      <div
        className="absolute bottom-1/3 right-1/2 w-[150px] h-[150px] bg-primary/20 rounded-full blur-md animate-float"
        style={{
          transform: `translateY(${offsets[4]}px) translateX(${mousePos.x * 40}px) translateZ(${mousePos.y * 20}px)`,
          animationDelay: "-4s",
          transformStyle: 'preserve-3d'
        }}
      />
      
      <div className="container mx-auto px-4 relative z-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Terminal Header */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 border border-border mb-8 animate-fade-in">
            <Terminal className="h-4 w-4 text-primary" />
            <span className="text-sm font-mono text-muted-foreground">
              <span className="text-primary">$</span> welcome to codehub
              <span className="terminal-cursor">_</span>
            </span>
          </div>

          {/* Main Heading */}
          <h1
            className="text-4xl md:text-6xl lg:text-7xl font-bold font-mono mb-6 animate-slide-up animate-glow-pulse"
            style={{
              transform: `translateY(${offsets[1] * 0.3}px) rotateX(${mousePos.y * 5}deg) rotateY(${mousePos.x * 5}deg) translateZ(${Math.abs(mousePos.x) * 20}px)`,
              transformStyle: 'preserve-3d',
              textShadow: `0 0 30px hsl(320 100% 70% / 0.5), 0 0 60px hsl(320 100% 70% / 0.3), 0 0 90px hsl(320 100% 70% / 0.1)`
            }}
          >
            <span className="text-foreground">Build.</span>{" "}
            <span className="text-gradient animate-float-slow">Learn.</span>{" "}
            <span className="text-foreground">Innovate.</span>
          </h1>

          {/* Subtitle */}
          <p
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-slide-up"
            style={{
              animationDelay: "0.1s",
              transform: `translateY(${offsets[0] * 0.2}px) rotateX(${mousePos.y * 2}deg) rotateY(${mousePos.x * 2}deg) translateZ(${Math.abs(mousePos.x) * 10}px)`,
              transformStyle: 'preserve-3d'
            }}
          >
            <Typewriter
              text="CodeHub is a student-led technical club dedicated to fostering innovation, collaboration, and technical excellence. Join us in shaping the future of technology."
              speed={50}
              delay={2000}
            />
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <Link to="/events">
              <Button
                variant="hero"
                size="xl"
                className="w-full sm:w-auto gap-2 animate-pulse-glow hover:scale-105 transition-all duration-300"
                style={{
                  transform: `translateY(${offsets[0] * 0.1}px) rotateX(${mousePos.y * 1}deg) rotateY(${mousePos.x * 1}deg)`,
                  transformStyle: 'preserve-3d'
                }}
              >
                <Sparkles className="h-5 w-5 animate-float-slow" />
                Join an Event
              </Button>
            </Link>
            <Link to="/projects">
              <Button
                variant="glass"
                size="xl"
                className="w-full sm:w-auto gap-2 hover:scale-105 transition-all duration-300"
                style={{
                  transform: `translateY(${offsets[0] * 0.1}px) rotateX(${mousePos.y * 1}deg) rotateY(${mousePos.x * 1}deg)`,
                  transformStyle: 'preserve-3d',
                  boxShadow: `0 0 20px hsl(180 100% 50% / 0.2)`
                }}
              >
                Explore Projects
                <ArrowRight className="h-5 w-5 animate-float-slow" />
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-16 max-w-lg mx-auto animate-slide-up" style={{ animationDelay: "0.3s" }}>
            {[
              { value: "50+", label: "Members" },
              { value: "20+", label: "Projects" },
              { value: "30+", label: "Events" },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold font-mono text-primary">{stat.value}</div>
                <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
