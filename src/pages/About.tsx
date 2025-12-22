import { Layout } from "@/components/layout/Layout";
import { Target, Eye, Lightbulb, Users } from "lucide-react";

const values = [
  { icon: Target, title: "Mission", description: "To empower students with cutting-edge technical skills and foster a culture of innovation and collaboration." },
  { icon: Eye, title: "Vision", description: "To be the leading student technical community, producing future tech leaders and innovators." },
  { icon: Lightbulb, title: "Innovation", description: "We encourage creative thinking and embrace new technologies to solve real-world problems." },
  { icon: Users, title: "Community", description: "Building strong connections among students who share a passion for technology." },
];

const About = () => {
  return (
    <Layout>
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold font-mono mb-6">
              About <span className="text-gradient">CodeHub</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              CodeHub is a student-led technical club dedicated to fostering innovation, learning, and collaboration. We bring together passionate students who want to build, learn, and grow together.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {values.map((item, index) => (
              <div key={index} className="glass glass-hover rounded-xl p-6">
                <div className="p-3 rounded-lg bg-primary/10 w-fit mb-4">
                  <item.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-mono font-semibold text-xl mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
