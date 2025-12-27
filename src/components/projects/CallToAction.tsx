import { Button } from "@/components/ui/button";
import { Sparkles, Users } from "lucide-react";

export const CallToAction = () => {
    return (
        <section className="py-24 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background/90 md:to-background/50 pointer-events-none" />

            {/* Decorative Glows */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-full max-h-[500px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />

            <div className="container mx-auto px-4 relative z-10 text-center">
                <div className="max-w-3xl mx-auto space-y-8 p-8 md:p-12 rounded-3xl bg-card/30 backdrop-blur-xl border border-white/10 shadow-2xl">
                    <h2 className="text-3xl md:text-5xl font-bold font-mono">
                        Got a crazy idea? <br />
                        <span className="text-gradient">Let's build it.</span>
                    </h2>

                    <p className="text-lg text-muted-foreground leading-relaxed">
                        Whether you're a seasoned developer or just starting out, there's a place for you here.
                        Join a team, learn new skills, and ship real products.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                        <Button size="lg" className="text-lg h-14 px-8 bg-primary hover:bg-primary/90 text-primary-foreground shadow-[0_0_30px_rgba(236,72,153,0.3)] hover:shadow-[0_0_50px_rgba(236,72,153,0.5)] transition-all">
                            <Sparkles className="mr-2 w-5 h-5" />
                            Propose a Project
                        </Button>
                        <Button size="lg" variant="outline" className="text-lg h-14 px-8 border-white/10 hover:bg-white/5">
                            <Users className="mr-2 w-5 h-5" />
                            Join a Team
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
};
