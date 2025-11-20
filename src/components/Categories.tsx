import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Tooltip, TooltipTrigger, TooltipContent } from "./ui/tooltip";
import { Star, CheckCircle2, Play } from "lucide-react";
import { Link } from 'react-router-dom';

interface Category {
  id: number;
  english: string;
  polish: string;
  image: string;
  wordsCount?: number;
  progress?: number;
  mastered?: boolean;
  new?: boolean;
  difficulty?: 'Beginner' | 'Intermediate' | 'Advanced';
  isFavorite: boolean;
}

// Przykładowe dane wszystkich kategorii
const allCategoriesData: Category[] = [
    {
        id: 1,
        english: "Food & Drink",
        polish: "Jedzenie i Napoje",
        image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=300&h=200&fit=crop",
        wordsCount: 45,
        progress: 78,
        mastered: true,
        difficulty: 'Beginner',
        isFavorite: true,
    },
    {
        id: 2,
        english: "Family Members",
        polish: "Członkowie rodziny",
        image: "https://images.unsplash.com/photo-1588979355313-6711a095465f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW1pbHklMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjA5MjgyNjF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        wordsCount: 80,
        progress: 50,
        difficulty: 'Beginner',
        isFavorite: false,
    },
    {
        id: 3,
        english: "At the Restaurant",
        polish: "W restauracji",
        image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=300&h=200&fit=crop",
        wordsCount: 95,
        progress: 20,
        difficulty: 'Intermediate',
        isFavorite: false,
    },
    {
        id: 4,
        english: "Everyday Activities",
        polish: "Codzienne czynności",
        image: "https://images.unsplash.com/photo-1547499013-647fed591a9a?w=300&h=200&fit=crop",
        wordsCount: 200,
        progress: 10,
        new: true,
        difficulty: 'Intermediate',
        isFavorite: true,
    },
];

export default function Categories() {
    const { t } = useTranslation();
    const [categories, setCategories] = useState(allCategoriesData);

    const toggleFavorite = (id: number, e: React.MouseEvent) => {
        e.stopPropagation();
        e.preventDefault();
        setCategories(
            categories.map((category) =>
                category.id === id ? { ...category, isFavorite: !category.isFavorite } : category
            )
        );
    };
    
    const getDifficultyColor = (difficulty: string) => {
        switch (difficulty) {
            case 'Beginner':
                return 'bg-green-500 hover:bg-green-600 text-white border-0';
            case 'Intermediate':
                return 'bg-orange-500 hover:bg-orange-600 text-white border-0';
            case 'Advanced':
                return 'bg-red-500 hover:bg-red-600 text-white border-0';
            default:
                return 'bg-muted';
        }
    };

    const renderCategoryCard = (category: Category) => (
        <Link to={`/category/${category.id}`} className="block">
            <Card className="group overflow-hidden bg-card/50 border-border hover:bg-card/80 transition-all duration-300 hover:scale-105 h-full">
                <div className="relative">
                    <ImageWithFallback
                        src={category.image}
                        alt={category.english}
                        className="w-full h-44 md:h-40 object-cover"
                    />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                                    <Play className="w-4 h-4 mr-2" />
                                    {t('startLearning', 'Start Learning')}
                                </Button>
                            </TooltipTrigger>
                            <TooltipContent>{t('startLearningTooltip', 'Start learning this category')}</TooltipContent>
                        </Tooltip>
                    </div>

                    {/* Badges */}
                    <div className="absolute top-3 left-3 md:top-2 md:left-2 flex flex-col gap-1">
                        {category.mastered && (
                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <Badge className="bg-green-500 text-white">
                                        <CheckCircle2 className="w-3 h-3 mr-1" />
                                        {t('mastered', 'Mastered')}
                                    </Badge>
                                </TooltipTrigger>
                                <TooltipContent>{t('masteredTooltip', 'Category fully mastered')}</TooltipContent>
                            </Tooltip>
                        )}
                        {category.new && (
                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <Badge variant="secondary" className="bg-primary text-primary-foreground">
                                        <Star className="w-3 h-3 mr-1" />
                                        {t('new', 'New')}
                                    </Badge>
                                </TooltipTrigger>
                                <TooltipContent>{t('newTooltip', 'New category')}</TooltipContent>
                            </Tooltip>
                        )}
                    </div>

                    {/* Difficulty, Word Count & Favorite Button */}
                    <div className="absolute top-3 right-3 md:top-2 md:right-2 flex flex-col items-end gap-1">
                        {category.difficulty && (
                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <span className="inline-flex">
                                        <Badge className={getDifficultyColor(category.difficulty)}>
                                            {category.difficulty.charAt(0)}
                                        </Badge>
                                    </span>
                                </TooltipTrigger>
                                <TooltipContent>{t(category.difficulty.toLowerCase(), category.difficulty)}</TooltipContent>
                            </Tooltip>
                        )}
                        {category.wordsCount && (
                            <Badge className="bg-black/50 backdrop-blur-sm text-white border-0">
                                {`${category.wordsCount} ${t('words', { count: category.wordsCount })}`}
                            </Badge>
                        )}
                         <Tooltip>
                            <TooltipTrigger asChild>
                                <Button variant="ghost" size="icon" className="h-8 w-8 mt-1 bg-black/50 backdrop-blur-sm" onClick={(e) => toggleFavorite(category.id, e)}>
                                    <Star className={`w-5 h-5 ${category.isFavorite ? 'text-yellow-500 fill-yellow-500' : 'text-gray-400'}`} />
                                </Button>
                            </TooltipTrigger>
                            <TooltipContent onClick={(e) => e.stopPropagation()}>{category.isFavorite ? t('removeFromFavorites', 'Remove from favorites') : t('addToFavorites', 'Add to favorites')}</TooltipContent>
                        </Tooltip>
                    </div>
                </div>

                <div className="p-5 md:p-4">
                    <h3 className="font-semibold mb-2 md:mb-1">{category.english}</h3>
                    <p className="text-sm text-primary mb-4 md:mb-3">{category.polish}</p>

                    <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground">{t('progress', 'Progress')}</span>
                            <span className="font-medium">{`${category.progress}%`}</span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2">
                            <div
                                className="bg-primary h-2 rounded-full transition-all duration-300"
                                style={{ width: `${category.progress}%` }}
                            />
                        </div>
                    </div>
                </div>
            </Card>
        </Link>
    );


    return (
        <div className="max-w-7xl mx-auto space-y-8 p-4 md:p-8">
            <div className="text-center space-y-2">
                <h1 className="text-3xl font-bold">{t('categories.title')}</h1>
                <p className="text-muted-foreground">{t('categories.description')}</p>
            </div>

            <div 
                className="grid gap-4"
                style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}
            >
                {categories.map((category) => (
                    <div key={category.id}>
                        {renderCategoryCard(category)}
                    </div>
                ))}
            </div>
        </div>
    );
}
