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
      <section className="modern-section">
        <div className="modern-container">
          <div className="text-center mb-20">
            <h1 className="modern-heading">Our <span className="text-gradient">Events</span></h1>
            <p className="modern-subheading max-w-3xl mx-auto">Join our workshops, hackathons, and tech talks.</p>
          </div>

          <div className="modern-grid grid-cols-1 lg:grid-cols-2 max-w-6xl mx-auto">
            {events.map((event, index) => (
              <div key={index} className={`modern-card p-8 group ${event.upcoming ? 'ring-2 ring-primary/30' : ''}`}>
                {event.upcoming && (
                  <div className="flex justify-center mb-6">
                    <span className="px-4 py-2 rounded-full text-sm font-mono font-bold bg-gradient-to-r from-primary to-accent text-white shadow-lg">
                      Upcoming Event
                    </span>
                  </div>
                )}
                <h3 className="font-mono font-bold text-2xl mb-4 text-foreground text-center">{event.title}</h3>
                <p className="text-muted-foreground text-base leading-relaxed mb-6 text-center">{event.description}</p>
                <div className="grid grid-cols-1 gap-3 mb-6">
                  <div className="flex items-center justify-center gap-2 text-muted-foreground">
                    <Calendar className="h-5 w-5 text-primary" />
                    <span className="font-medium">{event.date}</span>
                  </div>
                  <div className="flex items-center justify-center gap-2 text-muted-foreground">
                    <MapPin className="h-5 w-5 text-primary" />
                    <span className="font-medium">{event.location}</span>
                  </div>
                  <div className="flex items-center justify-center gap-2 text-muted-foreground">
                    <Users className="h-5 w-5 text-primary" />
                    <span className="font-medium">{event.attendees} spots available</span>
                  </div>
                </div>
                {event.upcoming && (
                  <div className="text-center">
                    <Button variant="hero" size="lg" className="w-full hover:scale-105 transition-transform">
                      Register Now
                    </Button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Events;
