import { Button } from "@/components/ui/button";
import { Rocket, Sparkles } from "lucide-react";

export const ProjectCTA = () => {
    return (
        <section className="py-24 relative overflow-hidden">
            <div className="modern-container">
                <div className="modern-card relative overflow-hidden p-12 text-center border-primary/20 bg-background/50 backdrop-blur-sm">
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-accent/10 opacity-50" />

                    <div className="relative z-10">
                        <div className="animate-in fade-in zoom-in-95 duration-500 delay-300">
                            <h2 className="text-3xl md:text-4xl font-bold font-display mb-4 text-foreground">
                                Have a Project Idea?
                            </h2>
                            <p className="text-muted-foreground max-w-xl mx-auto mb-8 text-lg">
                                Don't let your ideas gather dust. Find teammates, get mentorship, and bring your vision to life within CodeHub.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                                <Button size="lg" className="group rounded-full px-8 py-6 text-lg hover:shadow-[0_0_20px_rgba(var(--primary),0.5)] transition-all duration-300">
                                    <Rocket className="mr-2 h-5 w-5 group-hover:-translate-y-1 transition-transform" />
                                    Start a Project
                                </Button>
                                <Button variant="outline" size="lg" className="rounded-full px-8 py-6 text-lg border-white/10 hover:bg-white/5">
                                    <Sparkles className="mr-2 h-5 w-5" />
                                    Join Existing Team
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
