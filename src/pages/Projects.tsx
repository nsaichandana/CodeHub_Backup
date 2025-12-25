import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Github, ExternalLink } from "lucide-react";

const projects = [
  { title: "AI Study Assistant", description: "An AI-powered study companion that helps students organize notes and prepare for exams.", status: "ongoing", image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&h=400&fit=crop" },
  { title: "Campus Navigation App", description: "AR-powered navigation system for finding your way around campus.", status: "completed", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop" },
  { title: "E-Library Portal", description: "Digital library management system with smart recommendations.", status: "ongoing", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=400&fit=crop" },
  { title: "Event Management System", description: "Complete solution for organizing and managing club events.", status: "completed", image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=400&fit=crop" },
];

const Projects = () => {
  return (
    <Layout>
      <section className="modern-section">
        <div className="modern-container">
          <div className="text-center mb-20">
            <h1 className="modern-heading">Our <span className="text-gradient">Projects</span></h1>
            <p className="modern-subheading max-w-3xl mx-auto">Explore the innovative projects built by our members.</p>
          </div>

          <div className="modern-grid grid-cols-1 md:grid-cols-2 max-w-7xl mx-auto">
            {projects.map((project, index) => (
              <div key={index} className="modern-card overflow-hidden group">
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute top-4 right-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-mono font-semibold ${
                      project.status === 'ongoing'
                        ? 'bg-accent/90 text-white shadow-lg'
                        : 'bg-primary/90 text-white shadow-lg'
                    }`}>
                      {project.status}
                    </span>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="font-mono font-bold text-2xl mb-4 text-foreground">{project.title}</h3>
                  <p className="text-muted-foreground text-base leading-relaxed mb-6">{project.description}</p>
                  <div className="flex gap-3">
                    <Button variant="outline" size="sm" className="flex-1 hover:scale-105 transition-transform">
                      <Github className="h-4 w-4 mr-2" />Code
                    </Button>
                    <Button variant="ghost" size="sm" className="flex-1 hover:scale-105 transition-transform">
                      <ExternalLink className="h-4 w-4 mr-2" />Demo
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Projects;
