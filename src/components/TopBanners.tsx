
import { Button } from "./ui/button";
import { Target, Sparkles } from "lucide-react";
import { Tooltip, TooltipTrigger, TooltipContent } from "./ui/tooltip";
import { useContinueLearning } from "../hooks/useContinueLearning";
import { useFeaturedCategory } from "../hooks/useFeaturedCategory";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

// Definicja typu dla kategorii
interface Category {
  id: string;
  slug: string;
  nameKey: string;
  descriptionKey: string;
  progress: number;
  lastActivity: string;
}

// Dane kategorii teraz używają kluczy do tłumaczeń
const categories: Category[] = [
  { id: '1', slug: 'podroze-i-miejsca', nameKey: 'categoriesData.travel.name', descriptionKey: 'categoriesData.travel.description', progress: 80, lastActivity: '2024-07-22T10:00:00Z' },
  { id: '2', slug: 'jedzenie', nameKey: 'categoriesData.food.name', descriptionKey: 'categoriesData.food.description', progress: 100, lastActivity: '2024-07-23T12:00:00Z' },
  { id: '3', slug: 'praca-i-biznes', nameKey: 'categoriesData.work.name', descriptionKey: 'categoriesData.work.description', progress: 50, lastActivity: '2024-07-20T08:00:00Z' },
  { id: '4', slug: 'rodzina', nameKey: 'categoriesData.family.name', descriptionKey: 'categoriesData.family.description', progress: 100, lastActivity: '2024-07-19T15:00:00Z' },
  { id: '5', slug: 'sport', nameKey: 'categoriesData.sport.name', descriptionKey: 'categoriesData.sport.description', progress: 0, lastActivity: '' },
];

export default function TopBanners() {
  const { t } = useTranslation();
  const { handleContinueLearning } = useContinueLearning();
  const { getFeaturedCategory, handleStartLearning } = useFeaturedCategory();

  const [featuredCategory, setFeaturedCategory] = useState<Category | null>(null);

  useEffect(() => {
    const category = getFeaturedCategory(categories);
    setFeaturedCategory(category);
  }, []);

  const dailyGoalCount = 28;
  const dailyGoalTotal = 30;
  const wordsToGo = dailyGoalTotal - dailyGoalCount;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      {/* Baner celu dziennego */}
      <div className="relative bg-gradient-to-r from-primary/20 to-primary/40 rounded-xl p-6 overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
             <Tooltip>
              <TooltipTrigger asChild>
                <span className="inline-flex">
                  <Target className="w-6 h-6 text-primary" />
                </span>
              </TooltipTrigger>
              <TooltipContent>{t('topBanners.dailyGoal.title')}</TooltipContent>
            </Tooltip>
            <span className="text-sm font-medium text-primary">{t('topBanners.dailyGoal.title')}</span>
          </div>
          <h2 className="text-2xl font-bold mb-2">{t('topBanners.dailyGoal.progress', { count: dailyGoalCount, total: dailyGoalTotal })}</h2>
          <p className="text-muted-foreground mb-4">
            {t('topBanners.dailyGoal.description', { count: wordsToGo })}
          </p>
          <Button 
            className="bg-primary text-primary-foreground hover:bg-primary/90"
            onClick={() => handleContinueLearning(categories)}
          >
            {t('topBanners.dailyGoal.button')}
          </Button>
        </div>
        <div className="absolute -right-4 -top-4 w-32 h-32 bg-primary/20 rounded-full blur-xl" />
        <div className="absolute -right-8 -bottom-8 w-24 h-24 bg-primary/30 rounded-full blur-lg" />
      </div>

      {/* Baner polecanej kategorii */}
      <div className="relative bg-gradient-to-r from-primary/20 to-primary/40 rounded-xl p-6 overflow-hidden">
         <div className="relative z-10">
           <div className="flex items-center gap-2 mb-2">
            <Tooltip>
              <TooltipTrigger asChild>
                <span className="inline-flex">
                  <Sparkles className="w-6 h-6 text-primary" />
                </span>
              </TooltipTrigger>
              <TooltipContent>{t('topBanners.featuredCategory.title')}</TooltipContent>
            </Tooltip>
            <span className="text-sm font-medium text-primary">{t('topBanners.featuredCategory.title')}</span>
          </div>
          {featuredCategory ? (
            <>
              <h2 className="text-2xl font-bold mb-2">{t(featuredCategory.nameKey)}</h2>
              <p className="text-muted-foreground mb-4">{t(featuredCategory.descriptionKey)}</p>
              <Button 
                className="bg-primary text-primary-foreground hover:bg-primary/90"
                onClick={() => handleStartLearning(featuredCategory)}
              >
                {t('topBanners.featuredCategory.button')}
              </Button>
            </>
          ) : (
            <>
              <h2 className="text-2xl font-bold mb-2">{t('topBanners.featuredCategory.completed.title')}</h2>
              <p className="text-muted-foreground mb-4">{t('topBanners.featuredCategory.completed.description')}</p>
               <Button 
                className="bg-primary text-primary-foreground hover:bg-primary/90"
                onClick={() => handleStartLearning(null)}
              >
                {t('topBanners.featuredCategory.completed.button')}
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