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
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold font-mono mb-6">Get in <span className="text-gradient">Touch</span></h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Have questions? We'd love to hear from you.</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-4xl mx-auto">
            <div className="space-y-6">
              <div className="glass rounded-xl p-6 flex items-center gap-4">
                <div className="p-3 rounded-lg bg-primary/10"><Mail className="h-5 w-5 text-primary" /></div>
                <div><h3 className="font-mono font-semibold">Email</h3><p className="text-muted-foreground text-sm">codehub@example.com</p></div>
              </div>
              <div className="glass rounded-xl p-6 flex items-center gap-4">
                <div className="p-3 rounded-lg bg-primary/10"><MapPin className="h-5 w-5 text-primary" /></div>
                <div><h3 className="font-mono font-semibold">Location</h3><p className="text-muted-foreground text-sm">Tech Building, Room 101</p></div>
              </div>
            </div>
            
            <form onSubmit={handleSubmit} className="glass rounded-xl p-6 space-y-4">
              <Input placeholder="Your Name" value={name} onChange={(e) => setName(e.target.value)} required className="bg-secondary/50" />
              <Input type="email" placeholder="Your Email" value={email} onChange={(e) => setEmail(e.target.value)} required className="bg-secondary/50" />
              <Textarea placeholder="Your Message" value={message} onChange={(e) => setMessage(e.target.value)} required rows={4} className="bg-secondary/50" />
              <Button type="submit" variant="hero" className="w-full"><Send className="h-4 w-4 mr-2" />Send Message</Button>
            </form>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
