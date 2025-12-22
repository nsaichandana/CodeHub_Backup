import { Code2, Users, Calendar, Trophy } from "lucide-react";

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
  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-mono mb-4">
            Why Join <span className="text-gradient">CodeHub</span>?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We provide the environment and resources you need to excel in technology.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="glass glass-hover rounded-xl p-6 group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="p-3 rounded-lg bg-primary/10 w-fit mb-4 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-mono font-semibold text-lg mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
