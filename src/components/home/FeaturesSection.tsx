import { Code2, Users, Calendar, Trophy } from "lucide-react";
import { useMultiParallax } from "@/hooks/useParallax";

const features = [
  {
    icon: Code2,
    title: "Hands-on Projects",
    description: "Work on real-world projects that solve actual problems and build your portfolio.",
  },
  {
    icon: Users,
    title: "Collaborative Learning",
    description: "Learn alongside peers, share knowledge, and grow together as developers.",
  },
  {
    icon: Calendar,
    title: "Regular Events",
    description: "Attend workshops, hackathons, and tech talks from industry professionals.",
  },
  {
    icon: Trophy,
    title: "Recognition",
    description: "Get recognized for your achievements and contributions to the community.",
  },
];

export function FeaturesSection() {
  const { offsets, mousePos } = useMultiParallax([0.05, 0.1, 0.15, 0.2]);

  return (
    <section className="modern-section relative overflow-hidden">
      {/* Additional parallax background elements */}
      <div
        className="absolute top-10 left-10 w-32 h-32 bg-primary/5 rounded-full blur-xl"
        style={{
          transform: `translateY(${offsets[0]}px) translateX(${mousePos.x * 15}px)`,
          transformStyle: 'preserve-3d'
        }}
      />
      <div
        className="absolute bottom-20 right-20 w-24 h-24 bg-accent/8 rounded-full blur-lg"
        style={{
          transform: `translateY(${offsets[1]}px) translateX(${mousePos.x * -20}px)`,
          transformStyle: 'preserve-3d'
        }}
      />

      <div className="modern-container">
        <div className="text-center mb-20">
          <h2
            className="text-4xl md:text-5xl lg:text-6xl font-bold font-mono mb-6"
            style={{
              transform: `translateY(${offsets[1] * 0.3}px) rotateX(${mousePos.y * 8}deg) rotateY(${mousePos.x * 8}deg) translateZ(${Math.abs(mousePos.x) * 15}px)`,
              transformStyle: 'preserve-3d',
              textShadow: `0 0 20px hsl(320 100% 70% / 0.4)`
            }}
          >
            Why Join <span className="text-gradient">CodeHub</span>?
          </h2>
          <p
            className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto"
            style={{
              transform: `translateY(${offsets[0] * 0.2}px) rotateX(${mousePos.y * 3}deg) rotateY(${mousePos.x * 3}deg) translateZ(${Math.abs(mousePos.x) * 8}px)`,
              transformStyle: 'preserve-3d'
            }}
          >
            We provide the environment and resources you need to excel in technology.
          </p>
        </div>

        <div className="modern-grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 max-w-7xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={index}
              className="modern-card p-8 group cursor-pointer"
              style={{
                animationDelay: `${index * 0.1}s`,
                transform: `translateY(${offsets[2] * 0.1}px) rotateX(${mousePos.y * 4}deg) rotateY(${mousePos.x * 4}deg) translateZ(${Math.abs(mousePos.x) * 15}px)`,
                transformStyle: 'preserve-3d',
                transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = `translateY(${offsets[2] * 0.1}px) rotateX(${mousePos.y * 4}deg) rotateY(${mousePos.x * 4}deg) translateZ(40px) scale(1.05)`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = `translateY(${offsets[2] * 0.1}px) rotateX(${mousePos.y * 4}deg) rotateY(${mousePos.x * 4}deg) translateZ(${Math.abs(mousePos.x) * 15}px) scale(1)`;
              }}
            >
              <div className="p-4 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 w-fit mb-6 group-hover:scale-110 transition-all duration-300">
                <feature.icon className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-mono font-bold text-xl mb-4 text-foreground group-hover:text-primary transition-colors">{feature.title}</h3>
              <p className="text-muted-foreground text-base leading-relaxed group-hover:text-foreground/90 transition-colors">
                {feature.description}
              </p>
              <div className="mt-6 w-12 h-1 bg-gradient-to-r from-primary to-accent rounded-full opacity-60 group-hover:opacity-100 transition-opacity" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
