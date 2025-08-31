import { useState } from "react";
import { Heart, Home, Search, Users, Plus, MessageCircle, TrendingUp, Globe, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const Layout = ({ children }: { children: React.ReactNode }) => {
  const [activeTab, setActiveTab] = useState("home");

  const navItems = [
    { id: "home", icon: Home, label: "होम" },
    { id: "discover", icon: Search, label: "खोजें" },
    { id: "create", icon: Plus, label: "बनाएं" },
    { id: "communities", icon: Users, label: "समुदाय" },
    { id: "messages", icon: MessageCircle, label: "संदेश" },
  ];

  return (
    <div className="min-h-screen bg-background font-inter">
      {/* Top Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-card/80 backdrop-blur-lg border-b border-border">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center glow-primary">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                भारत Social
              </h1>
              <p className="text-xs text-muted-foreground">India's Social Platform</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Badge variant="secondary" className="language-badge">
              <Globe className="w-3 h-3 mr-1" />
              हिन्दी
            </Badge>
            <Button variant="outline" size="sm" className="glow-primary">
              <TrendingUp className="w-4 h-4 mr-2" />
              Creator Hub
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-16">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-card/90 backdrop-blur-lg border-t border-border">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-around py-2">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <Button
                  key={item.id}
                  variant="ghost"
                  size="sm"
                  onClick={() => setActiveTab(item.id)}
                  className={`flex flex-col items-center p-2 h-auto space-y-1 transition-all duration-300 ${
                    isActive 
                      ? "text-primary glow-primary" 
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <item.icon className={`w-5 h-5 ${isActive ? "animate-pulse" : ""}`} />
                  <span className="text-xs font-medium">{item.label}</span>
                  {isActive && (
                    <div className="w-1 h-1 bg-primary rounded-full animate-glow-pulse" />
                  )}
                </Button>
              );
            })}
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Layout;