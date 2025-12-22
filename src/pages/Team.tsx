import { Layout } from "@/components/layout/Layout";
import { Github, Linkedin, Twitter } from "lucide-react";

const teamMembers = [
  { name: "Alex Chen", role: "President", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop", bio: "Full-stack developer passionate about AI and machine learning." },
  { name: "Sarah Johnson", role: "Vice President", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop", bio: "Frontend specialist with a love for UI/UX design." },
  { name: "Mike Williams", role: "Tech Lead", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop", bio: "Backend engineer focused on scalable architectures." },
  { name: "Emily Davis", role: "Events Coordinator", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop", bio: "Organizing workshops and hackathons that inspire." },
];

const Team = () => {
  return (
    <Layout>
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold font-mono mb-6">
              Our <span className="text-gradient">Team</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Meet the passionate individuals who make CodeHub possible.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member, index) => (
              <div key={index} className="glass glass-hover rounded-xl p-6 text-center group">
                <img src={member.image} alt={member.name} className="w-24 h-24 rounded-full mx-auto mb-4 object-cover border-2 border-primary/30 group-hover:border-primary transition-colors" />
                <h3 className="font-mono font-semibold text-lg">{member.name}</h3>
                <p className="text-primary text-sm mb-2">{member.role}</p>
                <p className="text-muted-foreground text-sm mb-4">{member.bio}</p>
                <div className="flex justify-center gap-2">
                  <a href="#" className="p-2 rounded-lg hover:bg-primary/10 transition-colors"><Github className="h-4 w-4" /></a>
                  <a href="#" className="p-2 rounded-lg hover:bg-primary/10 transition-colors"><Linkedin className="h-4 w-4" /></a>
                  <a href="#" className="p-2 rounded-lg hover:bg-primary/10 transition-colors"><Twitter className="h-4 w-4" /></a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Team;
