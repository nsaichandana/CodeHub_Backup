import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { Code2, LayoutDashboard, FolderOpen, Calendar, Trophy, FileText, Mail, Users, LogOut, BarChart3 } from "lucide-react";
import type { User } from "@supabase/supabase-js";

const menuItems = [
  { icon: BarChart3, label: "Dashboard", id: "dashboard" },
  { icon: FolderOpen, label: "Projects", id: "projects" },
  { icon: Calendar, label: "Events", id: "events" },
  { icon: Trophy, label: "Hall of Fame", id: "hall-of-fame" },
  { icon: FileText, label: "Resources", id: "resources" },
  { icon: Mail, label: "Messages", id: "messages" },
  { icon: Users, label: "Team", id: "team" },
];

const Admin = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("dashboard");
  const navigate = useNavigate();

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user ?? null);
      setLoading(false);
      if (!session?.user) navigate("/auth");
    });

    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setLoading(false);
      if (!session?.user) navigate("/auth");
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="text-primary">Loading...</div></div>;

  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <aside className="w-64 bg-sidebar border-r border-sidebar-border p-4 flex flex-col">
        <div className="flex items-center gap-2 mb-8">
          <div className="p-2 rounded-lg bg-primary/10"><Code2 className="h-5 w-5 text-primary" /></div>
          <span className="font-mono font-bold text-lg">Code<span className="text-primary">Hub</span></span>
        </div>
        
        <nav className="flex-1 space-y-1">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === item.id ? 'bg-sidebar-accent text-sidebar-accent-foreground' : 'text-sidebar-foreground hover:bg-sidebar-accent/50'}`}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </button>
          ))}
        </nav>
        
        <div className="pt-4 border-t border-sidebar-border">
          <p className="text-xs text-muted-foreground mb-2 truncate">{user?.email}</p>
          <Button variant="ghost" size="sm" onClick={handleLogout} className="w-full justify-start gap-2">
            <LogOut className="h-4 w-4" />Sign Out
          </Button>
        </div>
      </aside>
      
      {/* Main Content */}
      <main className="flex-1 p-8">
        <h1 className="text-2xl font-mono font-bold mb-6 capitalize">{activeTab.replace('-', ' ')}</h1>
        
        {activeTab === "dashboard" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: "Total Projects", value: "20", icon: FolderOpen },
              { label: "Active Events", value: "5", icon: Calendar },
              { label: "Team Members", value: "12", icon: Users },
              { label: "New Messages", value: "8", icon: Mail },
            ].map((stat, i) => (
              <div key={i} className="glass rounded-xl p-6">
                <div className="flex items-center justify-between mb-2">
                  <stat.icon className="h-5 w-5 text-primary" />
                </div>
                <p className="text-3xl font-mono font-bold">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        )}
        
        {activeTab !== "dashboard" && (
          <div className="glass rounded-xl p-6">
            <p className="text-muted-foreground">Manage your {activeTab} here. Full CRUD functionality is ready to be connected to the database.</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default Admin;
