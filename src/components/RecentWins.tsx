import { BookmarkCheck, Clock } from "lucide-react";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Tooltip, TooltipTrigger, TooltipContent } from "./ui/tooltip";

interface WordData {
  id: number;
  english: string;
  polish: string;
  category: string;
  time: string;
  difficulty?: string;
}

export default function RecentWins() {
  const recentWords: WordData[] = [
    {
      id: 1,
      english: "Restaurant",
      polish: "Restauracja",
      category: "Food & Drink",
      time: "2 mins ago",
      difficulty: "Beginner"
    },
    {
      id: 2,
      english: "Airport",
      polish: "Lotnisko",
      category: "Travel",
      time: "5 mins ago",
      difficulty: "Beginner"
    },
    {
      id: 3,
      english: "Beautiful",
      polish: "Piękny",
      category: "Adjectives",
      time: "8 mins ago",
      difficulty: "Intermediate"
    },
    {
      id: 4,
      english: "Conference",
      polish: "Konferencja",
      category: "Business",
      time: "12 mins ago",
      difficulty: "Advanced"
    },
    {
      id: 5,
      english: "Library",
      polish: "Biblioteka",
      category: "Places",
      time: "15 mins ago",
      difficulty: "Beginner"
    }
  ];

  const getDifficultyColor = (difficulty?: string) => {
    switch (difficulty) {
      case "Beginner":
        return "bg-green-500/20 text-green-500";
      case "Intermediate":
        return "bg-amber-500/20 text-amber-500";
      case "Advanced":
        return "bg-red-500/20 text-red-500";
      default:
        return "bg-primary/20 text-primary";
    }
  };

  const renderWordCard = (word: WordData) => (
    <Card className="p-5 md:p-4 bg-card/50 border-border hover:bg-card/80 transition-colors h-full">
      <div className="space-y-4 md:space-y-3">
        <div className="flex items-center justify-between">
          <span className="font-medium truncate">{word.english}</span>
          {word.difficulty && (
            <Tooltip>
              <TooltipTrigger asChild>
                <span className="inline-flex">
                  <Badge variant="secondary" className={getDifficultyColor(word.difficulty)}>
                    {word.difficulty.charAt(0)}
                  </Badge>
                </span>
              </TooltipTrigger>
              <TooltipContent>{word.difficulty}</TooltipContent>
            </Tooltip>
          )}
        </div>
        
        <div>
          <p className="text-sm text-muted-foreground truncate">{word.category}</p>
          <p className="text-lg font-bold text-primary">{word.polish}</p>
        </div>
        
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <Tooltip>
            <TooltipTrigger asChild>
              <span className="inline-flex">
                <Clock className="w-3 h-3" />
              </span>
            </TooltipTrigger>
            <TooltipContent>Time learned</TooltipContent>
          </Tooltip>
          {word.time}
        </div>
      </div>
    </Card>
  );

  return (
    <div className="mb-8">
      <div className="flex items-center gap-3 mb-6">
        <Tooltip>
          <TooltipTrigger asChild>
            <span className="inline-flex">
              <BookmarkCheck className="w-6 h-6 text-primary" />
            </span>
          </TooltipTrigger>
          <TooltipContent>Recently Learned Words</TooltipContent>
        </Tooltip>
        <h2 className="text-2xl font-bold">Recently Learned</h2>
      </div>
      
      {/* Fluid responsive grid */}
      <div 
        className="grid gap-4"
        style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}
      >
        {recentWords.map((word) => (
          <div key={word.id}>
            {renderWordCard(word)}
          </div>
        ))}
      </div>
    </div>
  );
}
