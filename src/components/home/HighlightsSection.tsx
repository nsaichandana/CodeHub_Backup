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
    <section className="modern-section bg-card/30">
      <div className="modern-container">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold font-mono mb-6">
            What's <span className="text-gradient">Happening</span>
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
            Stay updated with our latest projects, events, and achievements.
          </p>
        </div>

        <div className="modern-grid grid-cols-1 lg:grid-cols-3 max-w-7xl mx-auto">
          {highlights.map((item, index) => (
            <div
              key={index}
              className="modern-card p-8 group hover:ring-2 hover:ring-primary/30 transition-all duration-300"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 group-hover:scale-110 transition-transform">
                  <item.icon className="h-7 w-7 text-primary" />
                </div>
                <span className="text-sm font-mono font-semibold text-muted-foreground uppercase tracking-wider">{item.title}</span>
              </div>
              <h3 className="font-mono font-bold text-2xl mb-4 text-foreground">{item.subtitle}</h3>
              <p className="text-muted-foreground text-base leading-relaxed mb-8">
                {item.description}
              </p>
              <Link to={item.link}>
                <Button variant="ghost" size="lg" className="w-full gap-3 group-hover:text-primary group-hover:bg-primary/5 transition-all duration-300 hover:scale-105">
                  {item.linkText}
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-2 transition-transform" />
                </Button>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
