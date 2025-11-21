
import { Button } from "./ui/button";
import { Target, Sparkles } from "lucide-react";
import { Tooltip, TooltipTrigger, TooltipContent } from "./ui/tooltip";
import { useContinueLearning } from "../hooks/useContinueLearning";
import { useFeaturedCategory } from "../hooks/useFeaturedCategory";
import { useEffect, useState } from "react";

// Przykładowe dane kategorii. W docelowej aplikacji te dane pochodziłyby z API lub stanu aplikacji.
// Rozszerzono o nowe kategorie i pola `polish` oraz `description`.
const categories = [
  { id: '1', slug: 'podroze-i-miejsca', polish: 'Podróże i miejsca', description: 'Opanuj podstawowe słownictwo na swoją następną podróż do Polski', progress: 80, lastActivity: '2024-07-22T10:00:00Z' },
  { id: '2', slug: 'jedzenie', polish: 'Jedzenie', description: 'Poznaj nazwy popularnych potraw i składników', progress: 100, lastActivity: '2024-07-23T12:00:00Z' },
  { id: '3', slug: 'praca-i-biznes', polish: 'Praca i biznes', description: 'Słownictwo niezbędne w środowisku zawodowym', progress: 50, lastActivity: '2024-07-20T08:00:00Z' },
  { id: '4', slug: 'rodzina', polish: 'Rodzina', description: 'Naucz się mówić o swoich najbliższych', progress: 100, lastActivity: '2024-07-19T15:00:00Z' },
  { id: '5', slug: 'sport', polish: 'Sport', description: 'Rozmawiaj o swoich ulubionych dyscyplinach', progress: 0, lastActivity: '' },
];

// Definicja typu dla kategorii, aby używać jej w komponencie
interface Category {
  id: string;
  slug: string;
  polish: string;
  description: string;
  progress: number;
  lastActivity: string;
}

export default function TopBanners() {
  const { handleContinueLearning } = useContinueLearning();
  const { getFeaturedCategory, handleStartLearning } = useFeaturedCategory();

  const [featuredCategory, setFeaturedCategory] = useState<Category | null>(null);

  useEffect(() => {
    // Ustal polecaną kategorię po stronie klienta, aby uniknąć problemów z SSR
    const category = getFeaturedCategory(categories);
    setFeaturedCategory(category);
  }, []); // Pusta tablica zależności zapewnia, że uruchomi się to raz po zamontowaniu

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

      {/* Baner polecanej kategorii (dynamiczny) */}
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
          {featuredCategory ? (
            <>
              <h2 className="text-2xl font-bold mb-2">{featuredCategory.polish}</h2>
              <p className="text-muted-foreground mb-4">{featuredCategory.description}</p>
              <Button 
                className="bg-primary text-primary-foreground hover:bg-primary/90"
                onClick={() => handleStartLearning(featuredCategory)}
              >
                Start Learning
              </Button>
            </>
          ) : (
            <>
              <h2 className="text-2xl font-bold mb-2">All categories completed!</h2>
              <p className="text-muted-foreground mb-4">You've mastered them all. Great job!</p>
               <Button 
                className="bg-primary text-primary-foreground hover:bg-primary/90"
                onClick={() => handleStartLearning(null)} // Przekieruje do /categories
              >
                Browse Categories
              </Button>
            </>
          )}
        </div>
        <div className="absolute -right-4 -top-4 w-32 h-32 bg-primary/20 rounded-full blur-xl" />
        <div className="absolute -right-8 -bottom-8 w-24 h-24 bg-primary/30 rounded-full blur-lg" />
      </div>
    </div>
  );
}