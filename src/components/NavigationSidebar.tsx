import { Link, useLocation } from "react-router-dom";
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
import { useTranslation } from "react-i18next";

export default function NavigationSidebar() {
  const location = useLocation();
  const { t } = useTranslation();
  const wordsLearnedCount = 342;

  const menuItems = [
    { icon: Home, label: t('sidebar.home'), path: "/" },
    { icon: BookOpen, label: t('sidebar.allWords'), path: "/all-words" },
    { icon: Star, label: t('sidebar.favorites'), path: "/favorites" },
    { icon: Sparkles, label: t('sidebar.practice'), path: "/practice" },
    { icon: Trophy, label: t('sidebar.achievements'), path: "/achievements" },
    { icon: Layers, label: t('sidebar.categories'), path: "/categories" },
    { icon: BarChart3, label: t('sidebar.statistics'), path: "/statistics" },
    { icon: Users, label: t('sidebar.community'), path: "/community" },
    { icon: Settings, label: t('sidebar.settings'), path: "/settings" },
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
            const isActive = location.pathname === item.path;
            return (
              <Tooltip key={index}>
                <TooltipTrigger asChild>
                  <Link to={item.path} className="w-full">
                    <Button
                      variant={isActive ? "default" : "ghost"}
                      className={`w-full justify-start gap-3 h-12 ${
                        isActive
                          ? "bg-primary text-primary-foreground hover:bg-primary/90"
                          : "text-muted-foreground hover:text-foreground hover:!bg-gray-200 dark:hover:!bg-[#2A2A35]"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      {item.label}
                    </Button>
                  </Link>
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
            <p className="text-sm text-muted-foreground">
              {t('sidebar.user.wordsLearned', { count: wordsLearnedCount })}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}