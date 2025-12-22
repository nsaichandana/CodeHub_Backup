import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Rocket, Star, Zap } from "lucide-react";

const highlights = [
  {
    icon: Rocket,
    title: "Latest Project",
    subtitle: "AI Study Assistant",
    description: "An AI-powered study companion that helps students organize notes and prepare for exams.",
    link: "/projects",
    linkText: "View Projects",
  },
  {
    icon: Zap,
    title: "Upcoming Event",
    subtitle: "Web3 Workshop",
    description: "Learn the fundamentals of blockchain and build your first decentralized application.",
    link: "/events",
    linkText: "See Events",
  },
  {
    icon: Star,
    title: "Hall of Fame",
    subtitle: "Top Achievers",
    description: "Celebrating our members who have achieved excellence in competitions and projects.",
    link: "/hall-of-fame",
    linkText: "View All",
  },
];

export function HighlightsSection() {
  return (
    <section className="py-24 bg-card/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-mono mb-4">
            What's <span className="text-gradient">Happening</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Stay updated with our latest projects, events, and achievements.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {highlights.map((item, index) => (
            <div
              key={index}
              className="glass rounded-xl overflow-hidden group hover:border-primary/30 transition-all duration-300"
            >
              <div className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <item.icon className="h-5 w-5 text-primary" />
                  </div>
                  <span className="text-sm font-mono text-muted-foreground">{item.title}</span>
                </div>
                <h3 className="font-mono font-bold text-xl mb-3">{item.subtitle}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  {item.description}
                </p>
                <Link to={item.link}>
                  <Button variant="ghost" size="sm" className="gap-2 group-hover:text-primary transition-colors">
                    {item.linkText}
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
