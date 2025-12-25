import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Mail, MapPin, Send } from "lucide-react";

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Message sent!", description: "We'll get back to you soon." });
    setName(""); setEmail(""); setMessage("");
  };

  return (
    <Layout>
      <section className="modern-section">
        <div className="modern-container">
          <div className="text-center mb-20">
            <h1 className="modern-heading">Get in <span className="text-gradient">Touch</span></h1>
            <p className="modern-subheading max-w-3xl mx-auto">Have questions? We'd love to hear from you.</p>
          </div>

          <div className="modern-grid grid-cols-1 lg:grid-cols-2 max-w-6xl mx-auto gap-16">
            <div className="space-y-8">
              <div className="modern-card p-8 flex items-center gap-6 group">
                <div className="p-4 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 group-hover:scale-110 transition-transform">
                  <Mail className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <h3 className="font-mono font-bold text-xl mb-2 text-foreground">Email</h3>
                  <p className="text-muted-foreground text-lg">codehub@example.com</p>
                </div>
              </div>
              <div className="modern-card p-8 flex items-center gap-6 group">
                <div className="p-4 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 group-hover:scale-110 transition-transform">
                  <MapPin className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <h3 className="font-mono font-bold text-xl mb-2 text-foreground">Location</h3>
                  <p className="text-muted-foreground text-lg">Tech Building, Room 101</p>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="modern-card p-8 space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-mono font-semibold text-foreground">Your Name</label>
                <Input
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="bg-secondary/30 border-border/50 h-12 text-lg focus:ring-2 focus:ring-primary/50"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-mono font-semibold text-foreground">Your Email</label>
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="bg-secondary/30 border-border/50 h-12 text-lg focus:ring-2 focus:ring-primary/50"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-mono font-semibold text-foreground">Your Message</label>
                <Textarea
                  placeholder="Tell us what's on your mind..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  rows={5}
                  className="bg-secondary/30 border-border/50 text-lg focus:ring-2 focus:ring-primary/50 resize-none"
                />
              </div>
              <Button
                type="submit"
                variant="hero"
                size="lg"
                className="w-full h-12 text-lg hover:scale-105 transition-transform"
              >
                <Send className="h-5 w-5 mr-2" />Send Message
              </Button>
            </form>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
