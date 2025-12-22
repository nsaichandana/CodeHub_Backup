import { Layout } from "@/components/layout/Layout";
import { Trophy } from "lucide-react";

const achievements = [
  { name: "John Doe", achievement: "1st Place - National Hackathon 2024", year: "2024", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop" },
  { name: "Jane Smith", achievement: "Google Summer of Code Finalist", year: "2024", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop" },
  { name: "Alex Johnson", achievement: "Best Innovation Award - TechFest", year: "2023", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop" },
];

const HallOfFame = () => {
  return (
    <Layout>
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Trophy className="h-12 w-12 text-primary mx-auto mb-4" />
            <h1 className="text-4xl md:text-5xl font-bold font-mono mb-6">Hall of <span className="text-gradient">Fame</span></h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Celebrating our members' outstanding achievements.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {achievements.map((item, index) => (
              <div key={index} className="glass glass-hover rounded-xl p-6 text-center">
                <img src={item.image} alt={item.name} className="w-20 h-20 rounded-full mx-auto mb-4 object-cover border-2 border-primary/30" />
                <h3 className="font-mono font-semibold text-lg">{item.name}</h3>
                <p className="text-primary text-sm mb-2">{item.year}</p>
                <p className="text-muted-foreground text-sm">{item.achievement}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default HallOfFame;
