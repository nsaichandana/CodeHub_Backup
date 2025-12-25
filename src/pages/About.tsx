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
      <section className="modern-section">
        <div className="modern-container">
          <div className="max-w-4xl mx-auto text-center mb-20">
            <h1 className="modern-heading">
              About <span className="text-gradient">CodeHub</span>
            </h1>
            <p className="modern-subheading max-w-3xl mx-auto">
              CodeHub is a student-led technical club dedicated to fostering innovation, learning, and collaboration. We bring together passionate students who want to build, learn, and grow together.
            </p>
          </div>

          <div className="modern-grid grid-cols-1 md:grid-cols-2 max-w-6xl mx-auto">
            {values.map((item, index) => (
              <div key={index} className="modern-card p-8 group">
                <div className="p-4 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 w-fit mb-6 group-hover:scale-110 transition-transform duration-300">
                  <item.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-mono font-bold text-2xl mb-4 text-foreground">{item.title}</h3>
                <p className="text-muted-foreground text-lg leading-relaxed">{item.description}</p>
                <div className="mt-6 w-12 h-1 bg-gradient-to-r from-primary to-accent rounded-full opacity-60 group-hover:opacity-100 transition-opacity" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
