import { Layout } from "@/components/layout/Layout";
import { Hero } from "@/components/projects/Hero";
import { ProjectsGrid } from "@/components/projects/ProjectsGrid";
import { ProjectLifecycle } from "@/components/projects/ProjectLifecycle";
import { CallToAction } from "@/components/projects/CallToAction";

const Projects = () => {
  return (
    <Layout>
      <div className="min-h-screen text-foreground overflow-x-hidden">
        {/* Background Gradients */}
        <div className="fixed inset-0 pointer-events-none z-0">
          <div className="absolute inset-0 grid-pattern opacity-[0.15]" />
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 blur-[120px] rounded-full opacity-30 mix-blend-screen" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent/20 blur-[120px] rounded-full opacity-30 mix-blend-screen" />
        </div>

        <main className="relative">
          <Hero />

          <div className="relative">
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            <ProjectsGrid />
          </div>

          <div className="relative">
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            <ProjectLifecycle />
          </div>

          <div className="relative">
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            <CallToAction />
          </div>
        </main>
      </div>
    </Layout>
  );
};

export default Projects;
