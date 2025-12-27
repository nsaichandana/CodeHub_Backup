import { ArrowDown } from "lucide-react";
import { useEffect, useState } from "react";

export const Hero = () => {
    const [text, setText] = useState("");
    const fullText = "Projects";

    useEffect(() => {
        let index = 0;
        const interval = setInterval(() => {
            setText(fullText.slice(0, index + 1));
            index++;
            if (index === fullText.length) clearInterval(interval);
        }, 200);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="relative min-h-[70vh] flex flex-col items-center justify-center text-center px-4 overflow-hidden perspective-1000">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/20 rounded-full blur-[100px] animate-pulse-glow" />
                <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-accent/20 rounded-full blur-[100px] animate-pulse-glow delay-1000" />

                {/* Floating Code Symbols */}
                <div className="absolute top-20 left-[10%] text-white/5 font-mono text-6xl animate-float-slow select-none">{"{"}</div>
                <div className="absolute bottom-40 right-[15%] text-white/5 font-mono text-6xl animate-float-slow delay-700 select-none">{"}"}</div>
                <div className="absolute top-1/3 right-[10%] text-white/5 font-mono text-4xl animate-float select-none">&lt;/&gt;</div>
                <div className="absolute bottom-1/3 left-[15%] text-white/5 font-mono text-4xl animate-float delay-500 select-none">npm</div>
            </div>

            <div className="relative z-10 max-w-4xl mx-auto space-y-8 animate-fade-in px-4">
                <div className="inline-block hover:scale-105 transition-transform duration-300">
                    <span className="px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-mono mb-4 inline-block backdrop-blur-sm shadow-[0_0_15px_rgba(236,72,153,0.3)]">
                        Innovate • Build • Inspire
                    </span>
                </div>

                <h1 className="text-6xl md:text-8xl font-bold font-mono tracking-tight leading-tight min-h-[1.2em]">
                    Our <span className="text-gradient hover:opacity-90 transition-opacity relative">
                        {text}
                        <span className="animate-pulse text-accent">_</span>
                    </span>
                </h1>

                <p className="text-xl md:text-2xl text-muted-foreground/80 leading-relaxed max-w-2xl mx-auto font-light">
                    Explore the cutting-edge solutions built by our community. <br className="hidden md:block" />
                    From <span className="text-foreground font-medium">AI tools</span> to <span className="text-foreground font-medium">campus utilities</span>, we turn ideas into reality.
                </p>

                <div className="flex justify-center pt-12">
                    <a href="#projects-grid" className="animate-bounce p-3 rounded-full hover:bg-white/5 transition-colors cursor-pointer group">
                        <ArrowDown className="text-muted-foreground w-8 h-8 group-hover:text-primary transition-colors" />
                    </a>
                </div>
            </div>
        </div>
    );
};
