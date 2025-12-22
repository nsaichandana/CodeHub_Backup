import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { FileText, Download, Video, Link as LinkIcon } from "lucide-react";

const resources = [
  { title: "React Beginner Guide", type: "PDF", category: "Tutorial", icon: FileText },
  { title: "Git & GitHub Workshop", type: "Video", category: "Workshop", icon: Video },
  { title: "System Design Basics", type: "PDF", category: "Study Material", icon: FileText },
  { title: "Interview Prep Guide", type: "Link", category: "Career", icon: LinkIcon },
];

const Resources = () => {
  return (
    <Layout>
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold font-mono mb-6">Learning <span className="text-gradient">Resources</span></h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Access curated materials to boost your learning.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto">
            {resources.map((resource, index) => (
              <div key={index} className="glass glass-hover rounded-xl p-4 flex items-center gap-4">
                <div className="p-3 rounded-lg bg-primary/10"><resource.icon className="h-5 w-5 text-primary" /></div>
                <div className="flex-1">
                  <h3 className="font-mono font-semibold">{resource.title}</h3>
                  <p className="text-muted-foreground text-sm">{resource.category} • {resource.type}</p>
                </div>
                <Button variant="ghost" size="icon"><Download className="h-4 w-4" /></Button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Resources;
