import { Flame, TrendingUp, BarChart3, Target, Award, Clock, ChevronRight } from "lucide-react";
import { ScrollArea } from "./ui/scroll-area";
import { Badge } from "./ui/badge";
import { Card } from "./ui/card";
import { Progress } from "./ui/progress";
import { Tooltip, TooltipTrigger, TooltipContent } from "./ui/tooltip";

interface StatItem {
  id: number;
  label: string;
  value: string;
  change?: string;
  color?: string;
}

interface Achievement {
  id: number;
  title: string;
  description: string;
  date: string;
  icon: any;
}

export default function GlobalChat() {
  const stats: StatItem[] = [
    {
      id: 1,
      label: "Words Today",
      value: "28",
      change: "+12 from yesterday"
    },
    {
      id: 2,
      label: "Study Time",
      value: "45 min",
      change: "Daily goal: 60 min"
    },
    {
      id: 3,
      label: "Accuracy",
      value: "87%",
      change: "+5% this week"
    },
    {
      id: 4,
      label: "Total Words",
      value: "342",
      change: "Level: Intermediate"
    }
  ];

  const recentAchievements: Achievement[] = [
    {
      id: 1,
      title: "Week Warrior",
      description: "7 day streak!",
      date: "Today",
      icon: Flame
    },
    {
      id: 2,
      title: "Quick Learner",
      description: "50 words in one day",
      date: "2 days ago",
      icon: Award
    },
    {
      id: 3,
      title: "Master",
      description: "100% accuracy on test",
      date: "5 days ago",
      icon: Target
    }
  ];

  return (
    <div className="w-80 bg-card border-l border-border h-full flex flex-col">
      {/* Stats Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Tooltip>
              <TooltipTrigger asChild>
                <span className="inline-flex">
                  <BarChart3 className="w-5 h-5 text-primary" />
                </span>
              </TooltipTrigger>
              <TooltipContent>Your Progress Statistics</TooltipContent>
            </Tooltip>
            <h3 className="font-semibold">Your Progress</h3>
          </div>
          <div className="flex items-center gap-2">
            <Tooltip>
              <TooltipTrigger asChild>
                <span className="inline-flex">
                  <Flame className="w-4 h-4 text-orange-500" />
                </span>
              </TooltipTrigger>
              <TooltipContent>Current streak</TooltipContent>
            </Tooltip>
            <span className="text-sm font-semibold text-orange-500">7 days</span>
          </div>
        </div>
      </div>

      {/* Stats Content */}
      <ScrollArea className="flex-1 p-4">
        <div className="space-y-6">
          {/* Daily Goal */}
          <Card 
            className="p-4 bg-gradient-to-r from-primary/10 to-primary/5 cursor-pointer transition-all duration-200 hover:brightness-110 hover:shadow-lg"
            onClick={() => console.log('Daily Goal clicked')}
          >
            <div className="flex items-center gap-2 mb-2">
              <Tooltip>
                <TooltipTrigger asChild>
                  <span className="inline-flex">
                    <Target className="w-4 h-4 text-primary" />
                  </span>
                </TooltipTrigger>
                <TooltipContent>Daily Goal Target</TooltipContent>
              </Tooltip>
              <span className="text-sm font-medium">Daily Goal</span>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold">28</span>
                <span className="text-sm text-muted-foreground">/ 30 words</span>
              </div>
              <Progress value={93} className="h-2" />
            </div>
          </Card>

          {/* Stats Grid */}
          <div className="space-y-3">
            {stats.map((stat) => (
              <div 
                key={stat.id} 
                className="flex items-center justify-between p-3 bg-accent/50 rounded-lg cursor-pointer transition-all duration-200 hover:brightness-110 hover:shadow-lg"
                onClick={() => console.log(`${stat.label} clicked`)}
              >
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="font-semibold">{stat.value}</p>
                  {stat.change && (
                    <p className="text-xs text-muted-foreground mt-1">{stat.change}</p>
                  )}
                </div>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <span className="inline-flex">
                      <TrendingUp className="w-5 h-5 text-primary" />
                    </span>
                  </TooltipTrigger>
                  <TooltipContent>View statistics</TooltipContent>
                </Tooltip>
              </div>
            ))}
          </div>

          {/* Recent Achievements */}
          <div>
            <h4 className="font-semibold mb-3 flex items-center gap-2">
              <Tooltip>
                <TooltipTrigger asChild>
                  <span className="inline-flex">
                    <Award className="w-4 h-4 text-primary" />
                  </span>
                </TooltipTrigger>
                <TooltipContent>Achievements</TooltipContent>
              </Tooltip>
              Recent Achievements
            </h4>
            <div className="space-y-3">
              {recentAchievements.map((achievement) => {
                const Icon = achievement.icon;
                return (
                  <div 
                    key={achievement.id} 
                    className="flex items-center gap-3 p-3 bg-card/50 rounded-lg border border-border cursor-pointer transition-all duration-200 hover:brightness-110 hover:shadow-lg"
                    onClick={() => console.log(`${achievement.title} clicked`)}
                  >
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0">
                          <Icon className="w-4 h-4 text-primary" />
                        </div>
                      </TooltipTrigger>
                      <TooltipContent>{achievement.title}</TooltipContent>
                    </Tooltip>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium text-sm">{achievement.title}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">{achievement.description}</p>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <span className="inline-flex">
                              <Clock className="w-3 h-3" />
                            </span>
                          </TooltipTrigger>
                          <TooltipContent>Achievement date</TooltipContent>
                        </Tooltip>
                        {achievement.date}
                      </div>
                    </div>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <span className="inline-flex">
                          <ChevronRight className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                        </span>
                      </TooltipTrigger>
                      <TooltipContent>View details</TooltipContent>
                    </Tooltip>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </ScrollArea>
    </div>
  );
}