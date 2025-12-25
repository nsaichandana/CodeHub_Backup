import { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { Background3D } from "../3d/Background3D";
import { Marquee } from "../ui/marquee";
import { CursorTrail } from "../ui/cursor-trail";
import { Code2, Sparkles, Zap, Rocket } from "lucide-react";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <Background3D />
      <CursorTrail />
      <Navbar />
      <main className="flex-1 pt-16">{children}</main>
      <Marquee speed={20}>
        <div className="flex items-center gap-2">
          <Code2 className="h-4 w-4 text-primary" />
          <span className="font-mono text-sm">CodeHub</span>
        </div>
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-accent" />
          <span className="font-mono text-sm">Innovation</span>
        </div>
        <div className="flex items-center gap-2">
          <Zap className="h-4 w-4 text-primary" />
          <span className="font-mono text-sm">Tech Excellence</span>
        </div>
        <div className="flex items-center gap-2">
          <Rocket className="h-4 w-4 text-accent" />
          <span className="font-mono text-sm">Building the Future</span>
        </div>
        <div className="flex items-center gap-2">
          <Code2 className="h-4 w-4 text-primary" />
          <span className="font-mono text-sm">Join the Community</span>
        </div>
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-accent" />
          <span className="font-mono text-sm">Learn & Grow</span>
        </div>
      </Marquee>
      <Footer />
    </div>
  );
}
