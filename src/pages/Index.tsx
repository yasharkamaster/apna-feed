import Layout from "@/components/Layout";
import FestivalBanner from "@/components/FestivalBanner";
import RegionalFeed from "@/components/RegionalFeed";
import CreatorMonetization from "@/components/CreatorMonetization";
import LanguageSelector from "@/components/LanguageSelector";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TrendingUp, MapPin, Users, Zap } from "lucide-react";

const Index = () => {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-6 pb-20">
        {/* Hero Section */}
        <section className="mb-8 text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent animate-fade-in">
              India का अपना Social Platform
            </h1>
            <p className="text-xl text-muted-foreground mb-6 animate-slide-up">
              Regional content, creator monetization, and cultural celebration - all in one place
            </p>
            
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <div className="flex items-center space-x-2 bg-accent px-4 py-2 rounded-full">
                <MapPin className="w-5 h-5 text-primary" />
                <span className="text-sm font-medium">22+ भारतीय Languages</span>
              </div>
              <div className="flex items-center space-x-2 bg-accent px-4 py-2 rounded-full">
                <Users className="w-5 h-5 text-secondary" />
                <span className="text-sm font-medium">Creator First</span>
              </div>
              <div className="flex items-center space-x-2 bg-accent px-4 py-2 rounded-full">
                <Zap className="w-5 h-5 text-success" />
                <span className="text-sm font-medium">UPI Payments</span>
              </div>
            </div>
            
            <div className="flex justify-center space-x-4 mb-8">
              <Button size="lg" className="bg-gradient-primary glow-primary-lg">
                <TrendingUp className="w-5 h-5 mr-2" />
                Explore Regional Content
              </Button>
              <LanguageSelector />
            </div>
          </div>
        </section>

        {/* Festival Banner */}
        <FestivalBanner />

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Feed */}
          <div className="lg:col-span-2">
            <RegionalFeed />
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Creator Monetization Card */}
            <CreatorMonetization />

            {/* Regional Trends */}
            <Card className="p-4 bg-gradient-card border-border-secondary">
              <h3 className="font-semibold mb-4 flex items-center">
                <TrendingUp className="w-5 h-5 mr-2 text-primary" />
                Regional Trends
              </h3>
              
              <div className="space-y-3">
                {[
                  { tag: "#MumbaiRains", posts: "2.4K posts", region: "महाराष्ट्र" },
                  { tag: "#DelhiMetro", posts: "1.8K posts", region: "दिल्ली" },
                  { tag: "#KeralaFood", posts: "1.2K posts", region: "केरल" },
                  { tag: "#BengaluruTech", posts: "3.1K posts", region: "कर्नाटक" },
                ].map((trend, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-accent rounded-lg hover:bg-accent-hover transition-colors cursor-pointer">
                    <div>
                      <p className="font-medium text-primary">{trend.tag}</p>
                      <p className="text-sm text-muted-foreground">{trend.posts} • {trend.region}</p>
                    </div>
                    <TrendingUp className="w-4 h-4 text-muted-foreground" />
                  </div>
                ))}
              </div>
            </Card>

            {/* Community Spotlight */}
            <Card className="p-4 bg-gradient-card border-border-secondary">
              <h3 className="font-semibold mb-4 flex items-center">
                <Users className="w-5 h-5 mr-2 text-secondary" />
                Community Spotlight
              </h3>
              
              <div className="space-y-3">
                {[
                  { name: "Hindi Poets United", members: "12.5K", growth: "+15%" },
                  { name: "South Indian Cuisine", members: "8.2K", growth: "+23%" },
                  { name: "Bollywood Updates", members: "45.1K", growth: "+8%" },
                ].map((community, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-accent rounded-lg hover:bg-accent-hover transition-colors cursor-pointer">
                    <div>
                      <p className="font-medium">{community.name}</p>
                      <p className="text-sm text-muted-foreground">{community.members} members</p>
                    </div>
                    <div className="text-right">
                      <span className="text-xs text-success">{community.growth}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Index;
