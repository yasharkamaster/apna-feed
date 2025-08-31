import { MapPin, TrendingUp, Users, Heart, MessageCircle, Share, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

const RegionalFeed = () => {
  const posts = [
    {
      id: 1,
      author: "प्रिया शर्मा",
      handle: "@priya_mumbai",
      location: "मुंबई, महाराष्ट्र",
      time: "2h",
      content: "आज मुंबई की बारिश में फंसे सभी लोगों के लिए चाय का स्टॉल लगाया है। #MumbaiRains #CommunityFirst 🌧️☕",
      language: "हिन्दी",
      likes: 2847,
      comments: 156,
      shares: 89,
      trending: true,
      image: "https://images.unsplash.com/photo-1542280756-74b2f55e73ab?w=500&h=300&fit=crop"
    },
    {
      id: 2,
      author: "Rajesh Kumar",
      handle: "@rajesh_delhi",
      location: "नई दिल्ली",
      time: "4h",
      content: "Delhi Metro's new route connecting Dwarka to Central Delhi is game-changing! Commute time reduced by 45 minutes 🚇",
      language: "English",
      likes: 1542,
      comments: 78,
      shares: 45,
      trending: false,
      image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=500&h=300&fit=crop"
    },
    {
      id: 3,
      author: "అనిల్ రెడ్డి",
      handle: "@anil_hyderabad",
      location: "హైదరాబాద్, తెలంగాణ",
      time: "6h",
      content: "హైదరాబాదీ బిర్యానీ vs చెన్నై బిర్యానీ - ఏది మీకు ఇష్టం? చెప్పండి కామెంట్స్‌లో 🍛",
      language: "తెలుగు",
      likes: 3254,
      comments: 892,
      shares: 234,
      trending: true,
      image: "https://images.unsplash.com/photo-1563379091339-03246963d64d?w=500&h=300&fit=crop"
    }
  ];

  return (
    <div className="space-y-4">
      {/* Regional Trending Header */}
      <Card className="p-4 bg-gradient-card border-border-secondary">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <MapPin className="w-5 h-5 text-primary" />
            <h2 className="text-lg font-semibold">आपके क्षेत्र में ट्रेंडिंग</h2>
          </div>
          <Badge variant="secondary" className="bg-primary/10 text-primary">
            <TrendingUp className="w-3 h-3 mr-1" />
            Live
          </Badge>
        </div>
        
        <div className="flex space-x-2 overflow-x-auto custom-scrollbar">
          {["#MumbaiRains", "#DelhiMetro", "#HyderabadBiryani", "#BengaluruTraffic", "#ChennaiSuper"].map((tag) => (
            <div key={tag} className="px-3 py-1 bg-accent rounded-full text-sm whitespace-nowrap">
              {tag}
            </div>
          ))}
        </div>
      </Card>

      {/* Posts Feed */}
      {posts.map((post, index) => (
        <Card key={post.id} className={`p-4 interactive animate-slide-up`} style={{ animationDelay: `${index * 0.1}s` }}>
          {/* Post Header */}
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center space-x-3">
              <Avatar className="w-10 h-10 ring-2 ring-primary/20">
                <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${post.author}`} />
                <AvatarFallback>{post.author[0]}</AvatarFallback>
              </Avatar>
              
              <div>
                <div className="flex items-center space-x-2">
                  <h3 className="font-semibold text-foreground">{post.author}</h3>
                  {post.trending && (
                    <Badge variant="secondary" className="bg-warning/10 text-warning text-xs">
                      <TrendingUp className="w-3 h-3 mr-1" />
                      Trending
                    </Badge>
                  )}
                </div>
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <span>{post.handle}</span>
                  <span>•</span>
                  <span className="flex items-center">
                    <MapPin className="w-3 h-3 mr-1" />
                    {post.location}
                  </span>
                  <span>•</span>
                  <span>{post.time}</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <span className="language-badge">{post.language}</span>
              <Button variant="ghost" size="sm">
                <MoreHorizontal className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Post Content */}
          <div className="mb-3">
            <p className="text-foreground leading-relaxed">{post.content}</p>
          </div>

          {/* Post Image */}
          {post.image && (
            <div className="mb-3 rounded-lg overflow-hidden">
              <img 
                src={post.image} 
                alt="Post content" 
                className="w-full h-64 object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          )}

          {/* Post Actions */}
          <div className="flex items-center justify-between pt-3 border-t border-border">
            <div className="flex items-center space-x-6">
              <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-red-500 group">
                <Heart className="w-4 h-4 mr-2 group-hover:fill-current transition-all" />
                <span className="font-medium">{post.likes.toLocaleString()}</span>
              </Button>
              
              <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-primary">
                <MessageCircle className="w-4 h-4 mr-2" />
                <span className="font-medium">{post.comments}</span>
              </Button>
              
              <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-success">
                <Share className="w-4 h-4 mr-2" />
                <span className="font-medium">{post.shares}</span>
              </Button>
            </div>
            
            <div className="flex items-center text-sm text-muted-foreground">
              <Users className="w-4 h-4 mr-1" />
              <span>{Math.floor(Math.random() * 50) + 10} viewing</span>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
};

export default RegionalFeed;