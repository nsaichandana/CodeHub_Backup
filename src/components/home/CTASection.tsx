import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Code2 } from "lucide-react";

export function CTASection() {
  return (
    <section className="modern-section relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl" />

      <div className="modern-container relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-3 p-4 rounded-3xl bg-gradient-to-r from-primary/10 to-accent/10 mb-10">
            <Code2 className="h-10 w-10 text-primary" />
          </div>

          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold font-mono mb-8 leading-tight">
            Ready to Start Your{" "}
            <span className="text-gradient">Journey</span>?
          </h2>

          <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed">
            Join CodeHub today and be part of a community that's shaping the future of technology.
            Connect, learn, and build amazing things together.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link to="/contact">
              <Button
                variant="hero"
                size="xl"
                className="w-full sm:w-auto gap-3 h-14 text-lg hover:scale-105 transition-transform"
              >
                Get in Touch
                <ArrowRight className="h-6 w-6" />
              </Button>
            </Link>
            <Link to="/about">
              <Button
                variant="glass"
                size="xl"
                className="w-full sm:w-auto h-14 text-lg hover:scale-105 transition-transform"
              >
                Learn More
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
