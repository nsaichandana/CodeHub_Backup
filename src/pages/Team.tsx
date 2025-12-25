import { useState, useMemo } from "react";
import { Layout } from "@/components/layout/Layout";
import { TeamShowcase3D } from "@/components/ui/team-showcase-3d";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Users, Heart, Sparkles, Search } from "lucide-react";

const teamMembers = [
  { name: "Alex Chen", role: "President", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop", bio: "Full-stack developer passionate about AI and machine learning.", github: "https://github.com", linkedin: "https://linkedin.com", twitter: "https://twitter.com" },
  { name: "Sarah Johnson", role: "Vice President", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop", bio: "Frontend specialist with a love for UI/UX design.", github: "https://github.com", linkedin: "https://linkedin.com" },
  { name: "Mike Williams", role: "Tech Lead", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop", bio: "Backend engineer focused on scalable architectures.", github: "https://github.com", linkedin: "https://linkedin.com", email: "mike@codehub.com" },
  { name: "Emily Davis", role: "Events Coordinator", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop", bio: "Organizing workshops and hackathons that inspire.", linkedin: "https://linkedin.com", twitter: "https://twitter.com" },
  { name: "David Kim", role: "AI/ML Lead", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop", bio: "Machine learning enthusiast building intelligent systems.", github: "https://github.com", linkedin: "https://linkedin.com" },
  { name: "Lisa Wang", role: "UI/UX Designer", image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=300&fit=crop", bio: "Creating beautiful and intuitive user experiences.", linkedin: "https://linkedin.com", twitter: "https://twitter.com" },
  { name: "James Rodriguez", role: "Mobile Dev Lead", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&h=300&fit=crop", bio: "Cross-platform mobile developer with React Native expertise.", github: "https://github.com", linkedin: "https://linkedin.com" },
  { name: "Anna Petrov", role: "Data Scientist", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&h=300&fit=crop", bio: "Turning data into actionable insights and predictions.", github: "https://github.com", email: "anna@codehub.com" },
  { name: "Carlos Mendez", role: "DevOps Engineer", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop", bio: "Automating deployments and ensuring system reliability.", github: "https://github.com", linkedin: "https://linkedin.com" },
  { name: "Sophie Turner", role: "Content Creator", image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=300&h=300&fit=crop", bio: "Creating engaging content and managing our online presence.", linkedin: "https://linkedin.com", twitter: "https://twitter.com" },
  { name: "Raj Patel", role: "Blockchain Developer", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&h=300&fit=crop", bio: "Building decentralized applications and smart contracts.", github: "https://github.com", linkedin: "https://linkedin.com" },
  { name: "Maya Singh", role: "Cybersecurity Lead", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&h=300&fit=crop", bio: "Ensuring our systems and data remain secure.", github: "https://github.com", email: "maya@codehub.com" },
  { name: "Tom Anderson", role: "Game Developer", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop", bio: "Creating immersive gaming experiences and interactive media.", github: "https://github.com", linkedin: "https://linkedin.com" },
  { name: "Zoe Chen", role: "AR/VR Specialist", image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=300&fit=crop", bio: "Exploring the future of augmented and virtual reality.", linkedin: "https://linkedin.com", twitter: "https://twitter.com" },
  { name: "Kevin Brown", role: "Cloud Architect", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop", bio: "Designing scalable cloud solutions and architectures.", github: "https://github.com", linkedin: "https://linkedin.com" },
  { name: "Nina Garcia", role: "IoT Developer", image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=300&h=300&fit=crop", bio: "Connecting the physical world with digital intelligence.", github: "https://github.com", email: "nina@codehub.com" },
  { name: "Ahmed Hassan", role: "Open Source Lead", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop", bio: "Promoting open source contributions and collaboration.", github: "https://github.com", linkedin: "https://linkedin.com" },
  { name: "Priya Sharma", role: "Technical Writer", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&h=300&fit=crop", bio: "Documenting our projects and creating learning resources.", linkedin: "https://linkedin.com", twitter: "https://twitter.com" },
  { name: "Lucas Silva", role: "Competitions Coordinator", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop", bio: "Organizing coding competitions and challenges.", github: "https://github.com", linkedin: "https://linkedin.com" },
  { name: "Isabella Rossi", role: "Community Manager", image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=300&fit=crop", bio: "Building and nurturing our amazing community.", linkedin: "https://linkedin.com", twitter: "https://twitter.com" },
  { name: "Daniel Lee", role: "Research Lead", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&h=300&fit=crop", bio: "Exploring cutting-edge technologies and research.", github: "https://github.com", email: "daniel@codehub.com" },
  { name: "Aisha Khan", role: "Diversity & Inclusion Officer", image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=300&h=300&fit=crop", bio: "Ensuring CodeHub is inclusive and welcoming to all.", linkedin: "https://linkedin.com", twitter: "https://twitter.com" },
  { name: "Marcus Johnson", role: "Sustainability Tech Lead", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop", bio: "Developing technology solutions for environmental challenges.", github: "https://github.com", linkedin: "https://linkedin.com" },
  { name: "Yuki Tanaka", role: "International Relations", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&h=300&fit=crop", bio: "Connecting with tech communities worldwide.", linkedin: "https://linkedin.com", twitter: "https://twitter.com" },
  { name: "Oliver Wright", role: "Mentorship Program Lead", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop", bio: "Guiding new members and fostering growth.", github: "https://github.com", email: "oliver@codehub.com" },
  { name: "Fatima Al-Zahra", role: "Innovation Lab Manager", image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=300&fit=crop", bio: "Managing our innovation space and experimental projects.", linkedin: "https://linkedin.com", twitter: "https://twitter.com" },
  { name: "Ethan Murphy", role: "Partnerships Coordinator", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop", bio: "Building relationships with industry partners.", linkedin: "https://linkedin.com", email: "ethan@codehub.com" },
  { name: "Sofia Dimitriadis", role: "Education Technology Lead", image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=300&h=300&fit=crop", bio: "Developing tools and platforms for better learning.", github: "https://github.com", linkedin: "https://linkedin.com" },
  { name: "Liam O'Connor", role: "Hackathon Organizer", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&h=300&fit=crop", bio: "Planning and executing epic hackathons.", github: "https://github.com", twitter: "https://twitter.com" },
  { name: "Amara Okafor", role: "Accessibility Advocate", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&h=300&fit=crop", bio: "Ensuring technology is accessible to everyone.", linkedin: "https://linkedin.com", email: "amara@codehub.com" },
];

const Team = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredMembers = useMemo(() => {
    if (!searchTerm) return teamMembers;
    return teamMembers.filter(member =>
      member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.bio.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  return (
    <Layout>
      <section className="modern-section">
        <div className="modern-container">
          <div className="text-center mb-20">
            <h1 className="modern-heading">
              Our <span className="text-gradient">Team</span>
            </h1>
            <p className="modern-subheading max-w-3xl mx-auto">
              Meet the passionate individuals who make CodeHub possible. Every member brings unique skills and dedication to our community.
            </p>
          </div>

          {/* Team Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto mb-16">
            <div className="modern-card p-6 text-center">
              <div className="p-4 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 w-fit mx-auto mb-4">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <div className="text-3xl font-bold font-mono text-foreground mb-2">{teamMembers.length}+</div>
              <div className="text-muted-foreground">Amazing Members</div>
            </div>
            <div className="modern-card p-6 text-center">
              <div className="p-4 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 w-fit mx-auto mb-4">
                <Heart className="h-8 w-8 text-primary" />
              </div>
              <div className="text-3xl font-bold font-mono text-foreground mb-2">100%</div>
              <div className="text-muted-foreground">Passionate</div>
            </div>
            <div className="modern-card p-6 text-center">
              <div className="p-4 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 w-fit mx-auto mb-4">
                <Sparkles className="h-8 w-8 text-primary" />
              </div>
              <div className="text-3xl font-bold font-mono text-foreground mb-2">∞</div>
              <div className="text-muted-foreground">Potential</div>
            </div>
          </div>

          {/* 3D Team Showcase */}
          <div className="modern-card p-8 mb-16">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold font-mono mb-4">
                Meet Our <span className="text-gradient">Family</span>
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto mb-6">
                Explore our diverse team of innovators, creators, and problem-solvers.
                Click on any member to learn more about their journey.
              </p>

              {/* Search */}
              <div className="max-w-md mx-auto relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search team members..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-secondary/30 border-border/50 focus:ring-2 focus:ring-primary/50"
                />
              </div>

              {filteredMembers.length !== teamMembers.length && (
                <p className="text-sm text-muted-foreground mt-4">
                  Showing {filteredMembers.length} of {teamMembers.length} members
                </p>
              )}
            </div>
            <TeamShowcase3D members={filteredMembers} />
          </div>

          {/* Call to Action */}
          <div className="text-center">
            <h3 className="text-2xl md:text-3xl font-bold font-mono mb-6">
              Want to Join Our <span className="text-gradient">Team</span>?
            </h3>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              We're always looking for passionate individuals who want to make a difference.
              Whether you're a beginner or an expert, there's a place for you here.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero" size="lg" className="hover:scale-105 transition-transform">
                Apply to Join
              </Button>
              <Button variant="outline" size="lg" className="hover:scale-105 transition-transform">
                Learn More About Us
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Team;
