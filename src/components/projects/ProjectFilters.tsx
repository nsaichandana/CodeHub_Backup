import { cn } from "@/lib/utils";

export type ProjectStatus = "all" | "ongoing" | "completed" | "planned";

interface ProjectFiltersProps {
    currentFilter: ProjectStatus;
    onFilterChange: (filter: ProjectStatus) => void;
}

export const ProjectFilters = ({ currentFilter, onFilterChange }: ProjectFiltersProps) => {
    const filters: { value: ProjectStatus; label: string }[] = [
        { value: "all", label: "All Projects" },
        { value: "ongoing", label: "Ongoing" },
        { value: "completed", label: "Completed" },
        { value: "planned", label: "Planned" },
    ];

    return (
        <div className="flex flex-wrap justify-center gap-2 mb-12">
            <div className="flex p-1 bg-secondary/30 backdrop-blur-md rounded-full border border-white/5">
                {filters.map((filter) => (
                    <button
                        key={filter.value}
                        onClick={() => onFilterChange(filter.value)}
                        className={cn(
                            "px-4 py-2 rounded-full text-sm font-medium transition-all duration-300",
                            currentFilter === filter.value
                                ? "bg-primary/20 text-primary shadow-[0_0_10px_rgba(var(--primary),0.3)] border border-primary/20"
                                : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                        )}
                    >
                        {filter.label}
                    </button>
                ))}
            </div>
        </div>
    );
};
