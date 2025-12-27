import { Lightbulb, Users, Code2, Trophy } from "lucide-react";

export const ProjectLifecycle = () => {
    const steps = [
        {
            icon: Lightbulb,
            title: "Ideate",
            description: "Pitch your idea or browse existing proposals. Every great project starts with a spark.",
            color: "text-amber-400",
            bg: "group-hover:bg-amber-400/20 bg-amber-400/10",
            border: "group-hover:border-amber-400/40 border-amber-400/20",
            shadow: "group-hover:shadow-[0_0_30px_rgba(251,191,36,0.2)]"
        },
        {
            icon: Users,
            title: "Team Up",
            description: "Find teammates with complementary skills. Designers, developers, and PMs unite.",
            color: "text-blue-400",
            bg: "group-hover:bg-blue-400/20 bg-blue-400/10",
            border: "group-hover:border-blue-400/40 border-blue-400/20",
            shadow: "group-hover:shadow-[0_0_30px_rgba(96,165,250,0.2)]"
        },
        {
            icon: Code2,
            title: "Build",
            description: "Turn coffee into code. Weekly sprints, mentorship, and hands-on learning.",
            color: "text-pink-400",
            bg: "group-hover:bg-pink-400/20 bg-pink-400/10",
            border: "group-hover:border-pink-400/40 border-pink-400/20",
            shadow: "group-hover:shadow-[0_0_30px_rgba(236,72,153,0.2)]"
        },
        {
            icon: Trophy,
            title: "Launch",
            description: "Ship it to the world. Present at our showcase events and add it to your portfolio.",
            color: "text-emerald-400",
            bg: "group-hover:bg-emerald-400/20 bg-emerald-400/10",
            border: "group-hover:border-emerald-400/40 border-emerald-400/20",
            shadow: "group-hover:shadow-[0_0_30px_rgba(52,211,153,0.2)]"
        }
    ];

    return (
        <section className="py-32 relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-primary/5 blur-[100px] rounded-full pointer-events-none" />

            <div className="container mx-auto px-4 z-10 relative">
                <div className="text-center mb-20 animate-fade-in">
                    <h2 className="text-4xl md:text-5xl font-bold font-mono mb-6">How It Works</h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                        From concept to deployment, we provide the structure and support you need to succeed.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {steps.map((step, index) => (
                        <div
                            key={step.title}
                            className="group relative p-8 rounded-3xl bg-card/40 backdrop-blur-sm border border-white/5 hover:border-white/10 transition-all duration-300 hover:-translate-y-2"
                        >
                            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-8 ${step.bg} ${step.color} border ${step.border} ${step.shadow} transition-all duration-300 group-hover:scale-110`}>
                                <step.icon className="w-7 h-7" />
                            </div>

                            <h3 className="text-2xl font-bold font-mono mb-4 group-hover:text-foreground transition-colors">
                                {step.title}
                            </h3>

                            <p className="text-base text-muted-foreground leading-relaxed group-hover:text-muted-foreground/80">
                                {step.description}
                            </p>

                            {/* Connector Line (visible on desktop) */}
                            {index < steps.length - 1 && (
                                <div className="hidden lg:block absolute top-15 left-[calc(100%-2rem)] w-[calc(100%+4rem)] h-[2px] bg-gradient-to-r from-white/5 via-white/10 to-transparent -z-10 opacity-50 group-hover:opacity-100 transition-opacity" />
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
