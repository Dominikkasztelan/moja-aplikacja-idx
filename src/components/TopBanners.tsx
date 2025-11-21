import { Button } from "./ui/button";
import { Target, Sparkles } from "lucide-react";
import { Tooltip, TooltipTrigger, TooltipContent } from "./ui/tooltip";
import { useContinueLearning } from "../hooks/useContinueLearning";

// Przykładowe dane kategorii. W docelowej aplikacji te dane pochodziłyby z API lub stanu aplikacji.
const categories = [
  { id: '1', slug: 'podroze', progress: 80, lastActivity: '2024-07-22T10:00:00Z' },
  { id: '2', slug: 'jedzenie', progress: 100, lastActivity: '2024-07-23T12:00:00Z' },
  { id: '3', slug: 'praca', progress: 50, lastActivity: '2024-07-21T08:00:00Z' },
  { id: '4', slug: 'rodzina', progress: 100, lastActivity: '2024-07-20T15:00:00Z' },
];

export default function TopBanners() {
  const { handleContinueLearning } = useContinueLearning();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      {/* Baner celu dziennego (Akcja główna) */}
      <div className="relative bg-gradient-to-r from-primary/20 to-primary/40 rounded-xl p-6 overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <Tooltip>
              <TooltipTrigger asChild>
                <span className="inline-flex">
                  <Target className="w-6 h-6 text-primary" />
                </span>
              </TooltipTrigger>
              <TooltipContent>Daily Goal</TooltipContent>
            </Tooltip>
            <span className="text-sm font-medium text-primary">Daily Goal</span>
          </div>
          <h2 className="text-2xl font-bold mb-2">28 of 30 Words</h2>
          <p className="text-muted-foreground mb-4">
            You're almost there! Complete 2 more words to reach your daily goal
          </p>
          <Button 
            className="bg-primary text-primary-foreground hover:bg-primary/90"
            onClick={() => handleContinueLearning(categories)}
          >
            Continue Learning
          </Button>
        </div>
        <div className="absolute -right-4 -top-4 w-32 h-32 bg-primary/20 rounded-full blur-xl" />
        <div className="absolute -right-8 -bottom-8 w-24 h-24 bg-primary/30 rounded-full blur-lg" />
      </div>

      {/* Baner polecanej kategorii (Akcja drugorzędna) */}
      <div className="relative bg-gradient-to-r from-primary/20 to-primary/40 rounded-xl p-6 overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <Tooltip>
              <TooltipTrigger asChild>
                <span className="inline-flex">
                  <Sparkles className="w-6 h-6 text-primary" />
                </span>
              </TooltipTrigger>
              <TooltipContent>Featured Category</TooltipContent>
            </Tooltip>
            <span className="text-sm font-medium text-primary">Featured Category</span>
          </div>
          <h2 className="text-2xl font-bold mb-2">Travel & Places</h2>
          <p className="text-muted-foreground mb-4">
            Master essential vocabulary for your next trip to Poland
          </p>
          {/* Poprawiony przycisk: czysty styl 'outline' spójny z paletą kolorów */}
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
            Start Learning
          </Button>
        </div>
        <div className="absolute -right-4 -top-4 w-32 h-32 bg-primary/20 rounded-full blur-xl" />
        <div className="absolute -right-8 -bottom-8 w-24 h-24 bg-primary/30 rounded-full blur-lg" />
      </div>
    </div>
  );
}