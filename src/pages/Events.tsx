import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Calendar, MapPin, Users } from "lucide-react";

const events = [
  { title: "Web3 Workshop", date: "Jan 15, 2025", location: "Tech Lab A", attendees: 50, description: "Learn blockchain fundamentals and build your first dApp.", upcoming: true },
  { title: "AI Hackathon 2025", date: "Feb 20, 2025", location: "Main Auditorium", attendees: 100, description: "24-hour hackathon focused on AI solutions.", upcoming: true },
  { title: "React Masterclass", date: "Dec 10, 2024", location: "Room 301", attendees: 35, description: "Deep dive into advanced React patterns.", upcoming: false },
];

const Events = () => {
  return (
    <Layout>
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold font-mono mb-6">Our <span className="text-gradient">Events</span></h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Join our workshops, hackathons, and tech talks.</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {events.map((event, index) => (
              <div key={index} className={`glass glass-hover rounded-xl p-6 ${event.upcoming ? 'border-primary/30' : ''}`}>
                {event.upcoming && <span className="px-2 py-1 rounded-full text-xs font-mono bg-primary/20 text-primary mb-4 inline-block">Upcoming</span>}
                <h3 className="font-mono font-semibold text-xl mb-3">{event.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">{event.description}</p>
                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
                  <span className="flex items-center gap-1"><Calendar className="h-4 w-4" />{event.date}</span>
                  <span className="flex items-center gap-1"><MapPin className="h-4 w-4" />{event.location}</span>
                  <span className="flex items-center gap-1"><Users className="h-4 w-4" />{event.attendees} spots</span>
                </div>
                {event.upcoming && <Button variant="hero" size="sm">Register Now</Button>}
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Events;
