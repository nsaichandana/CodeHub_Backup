import { Github, ExternalLink, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Project } from "./data";
import { Badge } from "@/components/ui/badge";
import { useRef, useState, MouseEvent } from "react";

interface ProjectCardProps {
    project: Project;
}

export const ProjectCard = ({ project }: ProjectCardProps) => {
    const cardRef = useRef<HTMLDivElement>(null);
    const [rotation, setRotation] = useState({ x: 0, y: 0 });
    const [opacity, setOpacity] = useState(0);

    const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return;

        const div = cardRef.current;
        const rect = div.getBoundingClientRect();

        const width = rect.width;
        const height = rect.height;

        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        const rotateX = (mouseY / height - 0.5) * -10; // Max 5deg rotation
        const rotateY = (mouseX / width - 0.5) * 10;

        setRotation({ x: rotateX, y: rotateY });
        setOpacity(1);
    };

    const handleMouseLeave = () => {
        setRotation({ x: 0, y: 0 });
        setOpacity(0);
    };

    return (
        <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="group relative h-full perspective-1000"
            style={{
                transform: `perspective(1000px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
                transition: 'transform 0.1s ease-out'
            }}
        >
            <div className="relative bg-black/20 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden h-full flex flex-col shadow-lg transition-all duration-500 group-hover:shadow-[0_0_40px_rgba(var(--primary-rgb),0.15)] group-hover:border-primary/30 group-hover:bg-black/40">

                {/* Mouse Glow Effect */}
                <div
                    className="absolute inset-0 pointer-events-none transition-opacity duration-300 mix-blend-screen"
                    style={{
                        background: `radial-gradient(800px circle at ${50 - rotation.y * 5}% ${50 - rotation.x * 5}%, rgba(255,255,255,0.08), transparent 40%)`,
                        opacity: opacity
                    }}
                />

                {/* Image Container */}
                <div className="relative h-64 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10 opacity-90 transition-opacity duration-500 group-hover:opacity-70" />
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-primary/20 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-1"
                    />

                    {/* Status Badge */}
                    <div className="absolute top-4 right-4 z-20">
                        <Badge
                            variant="outline"
                            className={`
                uppercase tracking-wider font-mono text-xs backdrop-blur-md border-white/10 shadow-lg
                ${project.status === 'ongoing' ? 'bg-amber-500/10 text-amber-500 border-amber-500/20' : ''}
                ${project.status === 'completed' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : ''}
                ${project.status === 'upcoming' ? 'bg-blue-500/10 text-blue-500 border-blue-500/20' : ''}
              `}
                        >
                            {project.status}
                        </Badge>
                    </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col relative z-20">
                    <div className="mb-4">
                        <h3 className="text-2xl font-bold font-mono mb-2 group-hover:text-primary transition-colors">
                            {project.title}
                        </h3>
                        <p className="text-muted-foreground leading-relaxed line-clamp-3 text-sm">
                            {project.description}
                        </p>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-6">
                        {project.tags.map((tag) => (
                            <span
                                key={tag}
                                className="px-2 py-1 text-xs rounded-md bg-white/5 text-white/60 border border-white/5 font-mono group-hover:border-white/10 transition-colors"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>

                    <div className="mt-auto flex gap-3 pt-4 border-t border-white/5">
                        {project.links?.github && (
                            <Button variant="ghost" size="sm" className="flex-1 gap-2 hover:bg-white/5 hover:text-white group/btn relative overflow-hidden" asChild>
                                <a href={project.links.github} target="_blank" rel="noopener noreferrer">
                                    <div className="absolute inset-0 bg-white/5 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300" />
                                    <Github className="w-4 h-4 relative z-10" />
                                    <span className="relative z-10">Code</span>
                                </a>
                            </Button>
                        )}
                        {project.links?.demo && (
                            <Button variant="default" size="sm" className="flex-1 gap-2 bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-all shadow-md hover:shadow-primary/25" asChild>
                                <a href={project.links.demo} target="_blank" rel="noopener noreferrer">
                                    <span>Live Demo</span>
                                    <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
                                </a>
                            </Button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};
