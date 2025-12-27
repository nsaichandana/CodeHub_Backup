import { PlusCircle, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";

export const EmptyState = () => {
    return (
        <div className="flex flex-col items-center justify-center py-20 px-4 text-center animate-fade-in border border-dashed border-white/10 rounded-2xl bg-white/5 backdrop-blur-sm">
            <div className="relative mb-6">
                <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full" />
                <div className="relative bg-card p-4 rounded-full border border-white/10">
                    <Rocket className="w-12 h-12 text-primary" />
                </div>
            </div>

            <h3 className="text-2xl font-bold font-mono mb-2">No Projects Found</h3>
            <p className="text-muted-foreground max-w-md mx-auto mb-8">
                We haven't listed any projects with this status yet. But the future is wide open!
            </p>

            <Button variant="outline" className="gap-2 hover:bg-white/5">
                <PlusCircle className="w-4 h-4" />
                Start a Project
            </Button>
        </div>
    );
};
