import { useState } from "react";
import { Project, projects } from "./data";
import { ProjectCard } from "./ProjectCard";
import { EmptyState } from "./EmptyState";
import { Badge } from "@/components/ui/badge";

export const ProjectsGrid = () => {
    const [filter, setFilter] = useState<'all' | Project['status']>('all');

    const filteredProjects = projects.filter(
        (project) => filter === 'all' || project.status === filter
    );

    const stats = {
        all: projects.length,
        ongoing: projects.filter(p => p.status === 'ongoing').length,
        completed: projects.filter(p => p.status === 'completed').length,
        upcoming: projects.filter(p => p.status === 'upcoming').length,
    };

    return (
        <section className="py-20 relative z-10">
            <div className="container mx-auto px-4">
                {/* Filters */}
                <div className="flex flex-wrap justify-center gap-4 mb-12 animate-fade-in">
                    {(['all', 'ongoing', 'completed', 'upcoming'] as const).map((status) => (
                        <button
                            key={status}
                            onClick={() => setFilter(status)}
                            className={`
                px-5 py-2.5 rounded-full border text-sm font-mono transition-all duration-500 relative overflow-hidden group
                ${filter === status
                                    ? 'bg-primary/20 border-primary/50 text-white shadow-[0_0_20px_rgba(236,72,153,0.4)] backdrop-blur-md'
                                    : 'bg-white/5 border-white/10 text-muted-foreground hover:bg-white/10 hover:border-white/20 hover:text-white backdrop-blur-sm'
                                }
              `}
                        >
                            <span className="relative z-10 flex items-center gap-2">
                                <span className="capitalize">{status}</span>
                                <Badge variant="secondary" className="bg-white/10 text-white border-white/10 h-5 px-1.5 min-w-[1.25rem]">
                                    {stats[status]}
                                </Badge>
                            </span>
                            {filter === status && (
                                <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 animate-pulse-glow" />
                            )}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                {filteredProjects.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredProjects.map((project, index) => (
                            <div
                                key={project.title}
                                className="animate-slide-up"
                                style={{ animationDelay: `${index * 100}ms` }}
                            >
                                <ProjectCard project={project} />
                            </div>
                        ))}
                    </div>
                ) : (
                    <EmptyState />
                )}
            </div>
        </section>
    );
};
