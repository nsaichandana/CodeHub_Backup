import { Lightbulb, Users, Code, Trophy } from "lucide-react";

export const ProjectGuidance = () => {
    const steps = [
        {
            icon: Lightbulb,
            title: "1. Proposal",
            description: "Have an idea? Pitch it to the community. No idea is too small or too ambitious."
        },
        {
            icon: Users,
            title: "2. Team Formation",
            description: "Find like-minded peers. Designers, frontend, backend, completely new? All welcome."
        },
        {
            icon: Code,
            title: "3. Development",
            description: "Build with mentorship. Regular check-ins, code reviews, and shared learning."
        },
        {
            icon: Trophy,
            title: "4. Showcase",
            description: "Launch your project. Present it at our events and add a powerful piece to your portfolio."
        }
    ];

    return (
        <section className="py-20 relative">
            <div className="modern-container">
                <div className="text-center mb-16">
                    <h2 className="modern-heading text-3xl md:text-4xl text-foreground">
                        How CodeHub <span className="text-gradient">Projects</span> Work
                    </h2>
                    <p className="modern-subheading mt-4 max-w-2xl mx-auto">
                        We're not just about code; we're about the journey from concept to deployment.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {steps.map((step, index) => (
                        <div key={index} className="relative group">
                            {/* Connector Line (Desktop) */}
                            {index < steps.length - 1 && (
                                <div className="hidden lg:block absolute top-8 left-1/2 w-full h-[2px] bg-gradient-to-r from-primary/50 to-transparent -z-10 opacity-30" />
                            )}

                            <div className="modern-card p-6 h-full border-primary/10 hover:border-primary/30 transition-colors bg-secondary/20 backdrop-blur-sm">
                                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                    <step.icon className="w-8 h-8 text-primary" />
                                </div>
                                <h3 className="text-xl font-bold font-display mb-3 text-foreground">{step.title}</h3>
                                <p className="text-muted-foreground leading-relaxed">
                                    {step.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
