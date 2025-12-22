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
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold font-mono mb-6">Our <span className="text-gradient">Projects</span></h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Explore the innovative projects built by our members.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div key={index} className="glass glass-hover rounded-xl overflow-hidden group">
                <img src={project.image} alt={project.title} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300" />
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-mono ${project.status === 'ongoing' ? 'bg-accent/20 text-accent' : 'bg-primary/20 text-primary'}`}>{project.status}</span>
                  </div>
                  <h3 className="font-mono font-semibold text-xl mb-2">{project.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4">{project.description}</p>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm"><Github className="h-4 w-4 mr-2" />Code</Button>
                    <Button variant="ghost" size="sm"><ExternalLink className="h-4 w-4 mr-2" />Demo</Button>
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
