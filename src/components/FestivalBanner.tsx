import { Sparkles, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const FestivalBanner = () => {
  return (
    <Card className="festival-glow p-4 mb-6 bg-gradient-card border-primary/20 animate-fade-in">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-warning/20 rounded-full flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-warning" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">🪔 दीवाली Special</h3>
            <p className="text-sm text-muted-foreground">
              Share your दीवाली moments with festive filters & effects
            </p>
          </div>
        </div>
        
        <Button variant="outline" size="sm" className="border-warning/30 text-warning hover:bg-warning/10">
          <Calendar className="w-4 h-4 mr-2" />
          Explore
        </Button>
      </div>
      
      <div className="mt-3 flex space-x-2">
        <div className="px-2 py-1 bg-warning/10 rounded-full text-xs text-warning">
          #दीवाली2024
        </div>
        <div className="px-2 py-1 bg-success/10 rounded-full text-xs text-success">
          #भारतीयत्योहार
        </div>
        <div className="px-2 py-1 bg-primary/10 rounded-full text-xs text-primary">
          #IndianFestivals
        </div>
      </div>
    </Card>
  );
};

export default FestivalBanner;