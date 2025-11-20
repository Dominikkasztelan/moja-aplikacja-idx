import { 
  Home, 
  BookOpen, 
  Trophy, 
  Users, 
  BarChart3, 
  Settings, 
  Layers,
  Star,
  Sparkles
} from "lucide-react";
import { Button } from "./ui/button";
import { Tooltip, TooltipTrigger, TooltipContent } from "./ui/tooltip";

export default function NavigationSidebar() {
  const menuItems = [
    { icon: Home, label: "Home", active: true },
    { icon: BookOpen, label: "All Words" },
    { icon: Star, label: "Favorites" },
    { icon: Sparkles, label: "Practice" },
    { icon: Trophy, label: "Achievements" },
    { icon: Layers, label: "Categories" },
    { icon: BarChart3, label: "Statistics" },
    { icon: Users, label: "Community" },
    { icon: Settings, label: "Settings" },
  ];

  return (
    <div className="w-64 bg-card border-r border-border h-full flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-2">
          <Tooltip>
            <TooltipTrigger asChild>
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-primary-foreground" />
              </div>
            </TooltipTrigger>
            <TooltipContent>PoliLearn - Learn Polish</TooltipContent>
          </Tooltip>
          <span className="text-xl font-semibold">PoliLearn</span>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 p-4">
        <div className="space-y-2">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <Tooltip key={index}>
                <TooltipTrigger asChild>
                  <Button
                    variant={item.active ? "default" : "ghost"}
                    className={`w-full justify-start gap-3 h-12 ${
                      item.active 
                        ? "bg-primary text-primary-foreground hover:bg-primary/90" 
                        : "text-muted-foreground hover:text-foreground hover:!bg-[#2A2A35]"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    {item.label}
                  </Button>
                </TooltipTrigger>
                <TooltipContent>{item.label}</TooltipContent>
              </Tooltip>
            );
          })}
        </div>
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-border">
        <div className="flex items-center gap-3 cursor-pointer hover:bg-accent rounded-lg p-2 -m-2 transition-colors">
          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
            <span className="text-primary-foreground font-medium">AN</span>
          </div>
          <div className="flex-1">
            <p className="font-medium">Anna Nowak</p>
            <p className="text-sm text-muted-foreground">342 words learned</p>
          </div>
        </div>
      </div>
    </div>
  );
}