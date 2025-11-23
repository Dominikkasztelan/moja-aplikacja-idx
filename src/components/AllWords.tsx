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
  englishKey: string;
  polishKey: string;
  image: string;
  wordsCount?: number;
  progress?: number;
  mastered?: boolean;
  new?: boolean;
  difficulty?: 'Beginner' | 'Intermediate' | 'Advanced';
  isFavorite: boolean;
}

const allCategoriesData: Category[] = [
    {
        id: 1,
        englishKey: "categories.foodAndDrink.english",
        polishKey: "categories.foodAndDrink.polish",
        image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=300&h=200&fit=crop",
        wordsCount: 45,
        progress: 78,
        mastered: true,
        difficulty: 'Beginner',
        isFavorite: true,
    },
    {
        id: 2,
        englishKey: "categories.musicalTacts.english",
        polishKey: "categories.musicalTacts.polish",
        image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=300&h=200&fit=crop",
        wordsCount: 30,
        progress: 90,
        new: true,
        difficulty: 'Beginner',
        isFavorite: false,
    },
    {
        id: 3,
        englishKey: "categories.coloring.english",
        polishKey: "categories.coloring.polish",
        image: "https://images.unsplash.com/photo-1528732263440-4b4a5b3941be?w=300&h=200&fit=crop",
        wordsCount: 20,
        progress: 100,
        mastered: true,
        difficulty: 'Intermediate',
        isFavorite: false,
    },
    {
        id: 4,
        englishKey: "categories.animals.english",
        polishKey: "categories.animals.polish",
        image: "https://images.unsplash.com/photo-1474511320723-9a56873867b5?w=300&h=200&fit=crop",
        wordsCount: 35,
        progress: 45,
        difficulty: 'Intermediate',
        isFavorite: false,
    },
    {
        id: 5,
        englishKey: "categories.family.english",
        polishKey: "categories.family.polish",
        image: "https://images.unsplash.com/photo-1588979355313-6711a095465f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW1pbHklMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjA5MjgyNjF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        wordsCount: 25,
        progress: 72,
        new: true,
        difficulty: 'Beginner',
        isFavorite: false,
    },
    {
        id: 6,
        englishKey: "categories.bodyParts.english",
        polishKey: "categories.bodyParts.polish",
        image: "https://images.unsplash.com/photo-1501869150797-9bbb64f782fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxodW1hbiUyMGJvZHl8ZW58MXx8fHwxNzYwOTY4ODU1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        wordsCount: 28,
        progress: 55,
        difficulty: 'Beginner',
        isFavorite: false,
    },
    {
        id: 7,
        englishKey: "categories.clothing.english",
        polishKey: "categories.clothing.polish",
        image: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbG90aGluZyUyMGZhc2hpb258ZW58MXx8fHwxNzYwOTI3OTE1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        wordsCount: 32,
        progress: 60,
        difficulty: 'Beginner',
        isFavorite: false,
    },
    {
        id: 8,
        englishKey: "categories.timeAndDays.english",
        polishKey: "categories.timeAndDays.polish",
        image: "https://images.unsplash.com/photo-1495088283039-b245241f3f88?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0aW1lJTIwY2xvY2t8ZW58MXx8fHwxNzYwOTY4ODg5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        wordsCount: 22,
        progress: 85,
        mastered: true,
        difficulty: 'Advanced',
        isFavorite: false,
    },
    {
        id: 9,
        englishKey: "categories.nature.english",
        polishKey: "categories.nature.polish",
        image: "https://images.unsplash.com/photo-1433086966358-54859d0ed716?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmV8ZW58MXx8fHwxNzYwOTY4OTIyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        wordsCount: 38,
        progress: 50,
        difficulty: 'Intermediate',
        isFavorite: false,
    },
    {
        id: 10,
        englishKey: "categories.emotions.english",
        polishKey: "categories.emotions.polish",
        image: "https://images.unsplash.com/photo-1612224497193-01c3b4f6b2b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbW90aW9uc3xlbnwxfHx8fDE3NjA5Njg5NTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        wordsCount: 24,
        progress: 38,
        difficulty: 'Advanced',
        isFavorite: false,
    },
];


export default function AllWords() {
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
                        alt={t(category.englishKey)}
                        className="w-full h-44 md:h-40 object-cover"
                    />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                                    <Play className="w-4 h-4 mr-2" />
                                    {t('startLearning')}
                                </Button>
                            </TooltipTrigger>
                            <TooltipContent>{t('startLearningTooltip')}</TooltipContent>
                        </Tooltip>
                    </div>

                    {/* Badges */}
                    <div className="absolute top-3 left-3 md:top-2 md:left-2 flex flex-col gap-1">
                        {category.mastered && (
                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <Badge className="bg-green-500 text-white">
                                        <CheckCircle2 className="w-3 h-3 mr-1" />
                                        {t('mastered')}
                                    </Badge>
                                </TooltipTrigger>
                                <TooltipContent>{t('masteredTooltip')}</TooltipContent>
                            </Tooltip>
                        )}
                        {category.new && (
                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <Badge variant="secondary" className="bg-primary text-primary-foreground">
                                        <Star className="w-3 h-3 mr-1" />
                                        {t('new')}
                                    </Badge>
                                </TooltipTrigger>
                                <TooltipContent>{t('newTooltip')}</TooltipContent>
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
                                            {t(category.difficulty.toLowerCase() + 'Short')}
                                        </Badge>
                                    </span>
                                </TooltipTrigger>
                                <TooltipContent>{t(category.difficulty.toLowerCase())}</TooltipContent>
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
                            <TooltipContent onClick={(e) => e.stopPropagation()}>{category.isFavorite ? t('removeFromFavorites') : t('addToFavorites')}</TooltipContent>
                        </Tooltip>
                    </div>
                </div>

                <div className="p-5 md:p-4">
                    <h3 className="font-semibold mb-2 md:mb-1">{t(category.englishKey)}</h3>
                    <p className="text-sm text-primary mb-4 md:mb-3">{t(category.polishKey)}</p>

                    <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground">{t('progress')}</span>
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
                <h2 className="text-3xl font-bold">{t('allWords.title')}</h2>
                <p className="text-muted-foreground">{t('allWords.description')}</p>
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