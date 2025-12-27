import { Rocket } from "lucide-react";

interface EmptyProjectsProps {
    hasActiveFilters: boolean;
    onClearFilters?: () => void;
}

export const EmptyProjects = ({ hasActiveFilters, onClearFilters }: EmptyProjectsProps) => {
    return (
        <div className="flex flex-col items-center justify-center py-20 text-center px-4">
            <div className="relative mb-6">
                <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full" />
                <div className="relative bg-background/50 border border-white/10 p-4 rounded-full">
                    <Rocket className="h-10 w-10 text-muted-foreground" />
                </div>
            </div>

            <h3 className="text-xl font-bold mb-2 text-foreground font-display">
                {hasActiveFilters ? "No matching projects found" : "The cosmos is currently empty"}
            </h3>

            <p className="text-muted-foreground max-w-md mb-6">
                {hasActiveFilters
                    ? "Try adjusting your filters or search terms to find what you're looking for."
                    : "Be the first to launch a project and leave your mark on the CodeHub universe."}
            </p>

            {hasActiveFilters && onClearFilters && (
                <button
                    onClick={onClearFilters}
                    className="text-primary hover:text-primary/80 underline underline-offset-4 transition-colors"
                >
                    Clear design filters
                </button>
            )}
        </div>
    );
};
