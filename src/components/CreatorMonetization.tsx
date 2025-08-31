import { DollarSign, TrendingUp, Users, Gift, Zap, IndianRupee } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const CreatorMonetization = () => {
  return (
    <Card className="p-6 bg-gradient-card border-border-secondary animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-success/20 rounded-full flex items-center justify-center">
            <IndianRupee className="w-5 h-5 text-success" />
          </div>
          <div>
            <h3 className="text-lg font-semibold">Creator Earnings</h3>
            <p className="text-sm text-muted-foreground">Your monetization dashboard</p>
          </div>
        </div>
        <Badge variant="secondary" className="bg-success/10 text-success">
          Active Creator
        </Badge>
      </div>

      {/* Earnings Overview */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="p-4 bg-accent rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">This Month</p>
              <p className="text-2xl font-bold text-success">₹12,500</p>
            </div>
            <TrendingUp className="w-6 h-6 text-success" />
          </div>
          <div className="flex items-center space-x-1 mt-2">
            <span className="text-xs text-success">+15%</span>
            <span className="text-xs text-muted-foreground">from last month</span>
          </div>
        </div>

        <div className="p-4 bg-accent rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Supporters</p>
              <p className="text-2xl font-bold text-primary">2,847</p>
            </div>
            <Users className="w-6 h-6 text-primary" />
          </div>
          <div className="flex items-center space-x-1 mt-2">
            <span className="text-xs text-primary">+8%</span>
            <span className="text-xs text-muted-foreground">new followers</span>
          </div>
        </div>
      </div>

      {/* Revenue Streams */}
      <div className="space-y-4 mb-6">
        <h4 className="font-semibold text-foreground">Revenue Streams</h4>
        
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-accent rounded-lg">
            <div className="flex items-center space-x-3">
              <Gift className="w-5 h-5 text-warning" />
              <div>
                <p className="font-medium">Tips & Donations</p>
                <p className="text-sm text-muted-foreground">UPI instant payments</p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-semibold text-warning">₹6,200</p>
              <p className="text-xs text-muted-foreground">148 tips</p>
            </div>
          </div>

          <div className="flex items-center justify-between p-3 bg-accent rounded-lg">
            <div className="flex items-center space-x-3">
              <DollarSign className="w-5 h-5 text-secondary" />
              <div>
                <p className="font-medium">Subscription Revenue</p>
                <p className="text-sm text-muted-foreground">Monthly subscribers</p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-semibold text-secondary">₹4,800</p>
              <p className="text-xs text-muted-foreground">96 subscribers</p>
            </div>
          </div>

          <div className="flex items-center justify-between p-3 bg-accent rounded-lg">
            <div className="flex items-center space-x-3">
              <Zap className="w-5 h-5 text-primary" />
              <div>
                <p className="font-medium">Ad Revenue Share</p>
                <p className="text-sm text-muted-foreground">From your content</p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-semibold text-primary">₹1,500</p>
              <p className="text-xs text-muted-foreground">2.3M views</p>
            </div>
          </div>
        </div>
      </div>

      {/* Next Payout Progress */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium">Next Payout</span>
          <span className="text-sm text-muted-foreground">₹12,500 / ₹15,000</span>
        </div>
        <Progress value={83} className="h-2" />
        <p className="text-xs text-muted-foreground mt-1">
          ₹2,500 more to reach minimum payout threshold
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex space-x-3">
        <Button className="flex-1 bg-gradient-primary glow-primary">
          <IndianRupee className="w-4 h-4 mr-2" />
          Withdraw Earnings
        </Button>
        <Button variant="outline" className="border-primary/30">
          View Analytics
        </Button>
      </div>
    </Card>
  );
};

export default CreatorMonetization;