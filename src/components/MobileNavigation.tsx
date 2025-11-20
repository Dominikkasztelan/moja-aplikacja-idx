import { 
  Home, 
  BookOpen, 
  Trophy, 
  Users, 
  BarChart3, 
  Settings, 
  Layers,
  Star,
  Sparkles,
  Menu
} from "lucide-react";
import { Button } from "./ui/button";
import { Tooltip, TooltipTrigger, TooltipContent } from "./ui/tooltip";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
  SheetDescription,
} from "./ui/sheet";

export default function MobileNavigation() {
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
    <div className="bg-card border-b border-border">
      <div className="flex items-center justify-between p-4">
        {/* Logo */}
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

        {/* Menu Button and User */}
        <div className="flex items-center gap-2">
          {/* User Profile (Mobile) */}
          <div className="flex items-center gap-2 cursor-pointer hover:bg-accent rounded-lg p-2 transition-colors">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <span className="text-primary-foreground text-sm font-medium">AN</span>
            </div>
          </div>

          {/* Hamburger Menu */}
          <Sheet>
            <Tooltip>
              <TooltipTrigger asChild>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <Menu className="w-6 h-6" />
                  </Button>
                </SheetTrigger>
              </TooltipTrigger>
              <TooltipContent>Open menu</TooltipContent>
            </Tooltip>
            <SheetContent side="left" className="mobile-nav-sheet w-64 p-0 bg-card">
              {/* Accessibility titles */}
              <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
              <SheetDescription className="sr-only">
                Main navigation menu for PoliLearn
              </SheetDescription>
              
              {/* Navigation Menu */}
              <nav className="p-4 font-bold text-[110%] bg-card">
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
                                : "text-muted-foreground hover:text-gray-200 hover:bg-secondary/50"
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
              <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-border bg-card">
                <div className="flex items-center gap-3 cursor-pointer hover:bg-secondary/50 rounded-lg p-2 -m-2 transition-colors group">
                  <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                    <span className="text-primary-foreground font-medium">AN</span>
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-white">Anna Nowak</p>
                    <p className="text-sm text-muted-foreground group-hover:text-gray-300 transition-colors">342 words learned</p>
                  </div>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </div>
  );
}
