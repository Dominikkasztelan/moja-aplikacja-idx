import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Tooltip, TooltipTrigger, TooltipContent } from "./ui/tooltip";
import { 
  BookOpen, 
  Play,
  Star,
  GraduationCap,
  TrendingUp,
  CheckCircle2
} from "lucide-react";

interface VocabularyWord {
  id: number;
  english: string;
  polish: string;
  category: string;
  image: string;
  wordsCount?: number;
  progress?: number;
  mastered?: boolean;
  new?: boolean;
  difficulty?: 'Beginner' | 'Intermediate' | 'Advanced';
}

export default function VocabularySections() {
  const beginnerWords: VocabularyWord[] = [
    {
      id: 1,
      english: "Food & Drink",
      polish: "Jedzenie i Napoje",
      category: "Beginner",
      image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=300&h=200&fit=crop",
      wordsCount: 45,
      progress: 78,
      mastered: true,
      difficulty: 'Beginner'
    },
    {
      id: 2,
      english: "Numbers",
      polish: "Liczby",
      category: "Beginner",
      image: "https://images.unsplash.com/photo-1600493033157-eed3fbe95d96?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxudW1iZXJzJTIwbWF0aGVtYXRpY3N8ZW58MXx8fHwxNzYwOTYyODM3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      wordsCount: 30,
      progress: 90,
      new: true,
      difficulty: 'Beginner'
    },
    {
      id: 3,
      english: "Colors",
      polish: "Kolory",
      category: "Beginner",
      image: "https://images.unsplash.com/photo-1525909002-1b05e0c869d8?w=300&h=200&fit=crop",
      wordsCount: 20,
      progress: 100,
      mastered: true,
      difficulty: 'Beginner'
    },
    {
      id: 4,
      english: "Animals",
      polish: "Zwierzęta",
      category: "Beginner",
      image: "https://images.unsplash.com/photo-1444464666168-49d633b86797?w=300&h=200&fit=crop",
      wordsCount: 35,
      progress: 45,
      difficulty: 'Beginner'
    },
    {
      id: 5,
      english: "Family",
      polish: "Rodzina",
      category: "Beginner",
      image: "https://images.unsplash.com/photo-1588979355313-6711a095465f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW1pbHklMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjA5MjgyNjF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      wordsCount: 25,
      progress: 72,
      new: true,
      difficulty: 'Beginner'
    },
    {
      id: 6,
      english: "Body Parts",
      polish: "Części Ciała",
      category: "Beginner",
      image: "https://images.unsplash.com/photo-1501869150797-9bbb64f782fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxodW1hbiUyMGJvZHl8ZW58MXx8fHwxNzYwOTY4ODU1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      wordsCount: 28,
      progress: 55,
      difficulty: 'Beginner'
    },
    {
      id: 7,
      english: "Clothing",
      polish: "Ubrania",
      category: "Beginner",
      image: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbG90aGluZyUyMGZhc2hpb258ZW58MXx8fHwxNzYwOTI3OTE1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      wordsCount: 32,
      progress: 60,
      difficulty: 'Beginner'
    },
    {
      id: 8,
      english: "Time & Days",
      polish: "Czas i Dni",
      category: "Beginner",
      image: "https://images.unsplash.com/photo-1631217617182-3abab444a537?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbG9jayUyMHRpbWV8ZW58MXx8fHwxNzYwOTI3OTE2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      wordsCount: 22,
      progress: 85,
      mastered: true,
      difficulty: 'Beginner'
    },
    {
      id: 9,
      english: "Nature",
      polish: "Natura",
      category: "Beginner",
      image: "https://images.unsplash.com/photo-1617634667039-8e4cb277ab46?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmUlMjBsYW5kc2NhcGV8ZW58MXx8fHwxNzYwODYwNzkxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      wordsCount: 38,
      progress: 50,
      difficulty: 'Beginner'
    },
    {
      id: 10,
      english: "Emotions",
      polish: "Emocje",
      category: "Beginner",
      image: "https://images.unsplash.com/photo-1697383904745-86d0363e9875?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbW90aW9ucyUyMGZhY2VzfGVufDF8fHx8MTc2MDk2ODg1Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      wordsCount: 24,
      progress: 38,
      difficulty: 'Beginner'
    }
  ];

  const intermediateWords: VocabularyWord[] = [
    {
      id: 1,
      english: "Travel & Places",
      polish: "Podróże i Miejsca",
      category: "Intermediate",
      image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=300&h=200&fit=crop",
      wordsCount: 60,
      progress: 65,
      new: true,
      difficulty: 'Intermediate'
    },
    {
      id: 2,
      english: "Weather",
      polish: "Pogoda",
      category: "Intermediate",
      image: "https://images.unsplash.com/photo-1592210454359-9043f067919b?w=300&h=200&fit=crop",
      wordsCount: 25,
      progress: 80,
      difficulty: 'Intermediate'
    },
    {
      id: 3,
      english: "Shopping",
      polish: "Zakupy",
      category: "Intermediate",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=300&h=200&fit=crop",
      wordsCount: 40,
      progress: 55,
      mastered: true,
      difficulty: 'Intermediate'
    },
    {
      id: 4,
      english: "Health & Medicine",
      polish: "Zdrowie i Medycyna",
      category: "Intermediate",
      image: "https://images.unsplash.com/photo-1630094539356-db820e921e83?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGglMjBtZWRpY2luZXxlbnwxfHx8fDE3NjA5NjI4NDR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      wordsCount: 50,
      progress: 35,
      difficulty: 'Intermediate'
    },
    {
      id: 5,
      english: "Technology",
      polish: "Technologia",
      category: "Intermediate",
      image: "https://images.unsplash.com/photo-1653132491302-fbee23efb785?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwY29tcHV0ZXJ8ZW58MXx8fHwxNzYwODcxNDM3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      wordsCount: 55,
      progress: 42,
      new: true,
      difficulty: 'Intermediate'
    },
    {
      id: 6,
      english: "Sports & Hobbies",
      polish: "Sport i Hobby",
      category: "Intermediate",
      image: "https://images.unsplash.com/photo-1660324834217-40c22f1cf42e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcG9ydHMlMjBhY3Rpdml0eXxlbnwxfHx8fDE3NjA5NDk0MDl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      wordsCount: 45,
      progress: 68,
      difficulty: 'Intermediate'
    },
    {
      id: 7,
      english: "Education",
      polish: "Edukacja",
      category: "Intermediate",
      image: "https://images.unsplash.com/photo-1665492095698-8ea8406cdf2a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlZHVjYXRpb24lMjBzY2hvb2x8ZW58MXx8fHwxNzYwOTMzMTI1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      wordsCount: 48,
      progress: 52,
      difficulty: 'Intermediate'
    },
    {
      id: 8,
      english: "Transportation",
      polish: "Transport",
      category: "Intermediate",
      image: "https://images.unsplash.com/photo-1515681239795-dfbc47075158?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFuc3BvcnRhdGlvbiUyMHZlaGljbGVzfGVufDF8fHx8MTc2MDk2ODg1Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      wordsCount: 35,
      progress: 70,
      mastered: true,
      difficulty: 'Intermediate'
    },
    {
      id: 9,
      english: "Environment",
      polish: "Środowisko",
      category: "Intermediate",
      image: "https://images.unsplash.com/photo-1635455604384-cc48ac5ecd72?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbnZpcm9ubWVudCUyMG5hdHVyZXxlbnwxfHx8fDE3NjA4NDg5Mzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      wordsCount: 42,
      progress: 44,
      difficulty: 'Intermediate'
    },
    {
      id: 10,
      english: "Media & Entertainment",
      polish: "Media i Rozrywka",
      category: "Intermediate",
      image: "https://images.unsplash.com/photo-1760404700115-461c3872e160?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpYSUyMGVudGVydGFpbm1lbnR8ZW58MXx8fHwxNzYwOTUxNjcwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      wordsCount: 58,
      progress: 30,
      new: true,
      difficulty: 'Intermediate'
    }
  ];

  const advancedWords: VocabularyWord[] = [
    {
      id: 1,
      english: "Business & Work",
      polish: "Biznes i Praca",
      category: "Advanced",
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=300&h=200&fit=crop",
      wordsCount: 75,
      progress: 40,
      new: true,
      difficulty: 'Advanced'
    },
    {
      id: 2,
      english: "Politics",
      polish: "Polityka",
      category: "Advanced",
      image: "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=300&h=200&fit=crop",
      wordsCount: 50,
      progress: 20,
      difficulty: 'Advanced'
    },
    {
      id: 3,
      english: "Law & Justice",
      polish: "Prawo i Sprawiedliwość",
      category: "Advanced",
      image: "https://images.unsplash.com/photo-1589994965851-a8f479c573a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXclMjBqdXN0aWNlfGVufDF8fHx8MTc2MDk2Mjg0Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      wordsCount: 65,
      progress: 15,
      difficulty: 'Advanced'
    },
    {
      id: 4,
      english: "Science & Research",
      polish: "Nauka i Badania",
      category: "Advanced",
      image: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2llbmNlJTIwcmVzZWFyY2h8ZW58MXx8fHwxNzYwOTM4Mzk1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      wordsCount: 80,
      progress: 28,
      new: true,
      difficulty: 'Advanced'
    },
    {
      id: 5,
      english: "Finance & Economics",
      polish: "Finanse i Ekonomia",
      category: "Advanced",
      image: "https://images.unsplash.com/photo-1613986359727-2be0b6ea02c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5hbmNlJTIwZWNvbm9taWNzfGVufDF8fHx8MTc2MDk2Mjg0Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      wordsCount: 70,
      progress: 33,
      difficulty: 'Advanced'
    },
    {
      id: 6,
      english: "Art & Culture",
      polish: "Sztuka i Kultura",
      category: "Advanced",
      image: "https://images.unsplash.com/photo-1486589089611-394385ff1a68?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnQlMjBjdWx0dXJlfGVufDF8fHx8MTc2MDk1MTU0OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      wordsCount: 55,
      progress: 46,
      mastered: true,
      difficulty: 'Advanced'
    },
    {
      id: 7,
      english: "Philosophy",
      polish: "Filozofia",
      category: "Advanced",
      image: "https://images.unsplash.com/photo-1643050079091-1d4a51e07ba0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaGlsb3NvcGh5JTIwYm9va3N8ZW58MXx8fHwxNzYwODk3MjI0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      wordsCount: 62,
      progress: 25,
      difficulty: 'Advanced'
    },
    {
      id: 8,
      english: "Medicine",
      polish: "Medycyna",
      category: "Advanced",
      image: "https://images.unsplash.com/photo-1564732005956-20420ebdab60?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwaG9zcGl0YWx8ZW58MXx8fHwxNzYwOTM0MDQ0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      wordsCount: 85,
      progress: 18,
      new: true,
      difficulty: 'Advanced'
    },
    {
      id: 9,
      english: "Engineering",
      polish: "Inżynieria",
      category: "Advanced",
      image: "https://images.unsplash.com/photo-1581089782924-ecae2db494e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbmdpbmVlcmluZyUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzYwOTU1MDI4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      wordsCount: 72,
      progress: 12,
      difficulty: 'Advanced'
    },
    {
      id: 10,
      english: "Psychology",
      polish: "Psychologia",
      category: "Advanced",
      image: "https://images.unsplash.com/photo-1617791160536-598cf32026fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwc3ljaG9sb2d5JTIwYnJhaW58ZW58MXx8fHwxNzYwOTQwNjUwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      wordsCount: 68,
      progress: 22,
      difficulty: 'Advanced'
    }
  ];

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

  const renderWordCard = (word: VocabularyWord) => (
    <Card className="group overflow-hidden bg-card/50 border-border hover:bg-card/80 transition-all duration-300 hover:scale-105 h-full">
      <div className="relative">
        <ImageWithFallback
          src={word.image}
          alt={word.english}
          className="w-full h-44 md:h-40 object-cover"
        />
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                <Play className="w-4 h-4 mr-2" />
                Start Learning
              </Button>
            </TooltipTrigger>
            <TooltipContent>Start learning this category</TooltipContent>
          </Tooltip>
        </div>
        
        {/* Badges */}
        <div className="absolute top-3 left-3 md:top-2 md:left-2 flex flex-col gap-1">
          {word.mastered && (
            <Tooltip>
              <TooltipTrigger asChild>
                <Badge className="bg-green-500 text-white">
                  <CheckCircle2 className="w-3 h-3 mr-1" />
                  Mastered
                </Badge>
              </TooltipTrigger>
              <TooltipContent>Category fully mastered</TooltipContent>
            </Tooltip>
          )}
          {word.new && (
            <Tooltip>
              <TooltipTrigger asChild>
                <Badge variant="secondary" className="bg-primary text-primary-foreground">
                  <Star className="w-3 h-3 mr-1" />
                  New
                </Badge>
              </TooltipTrigger>
              <TooltipContent>New category</TooltipContent>
            </Tooltip>
          )}
        </div>

        {/* Difficulty Badge and Word Count */}
        <div className="absolute top-3 right-3 md:top-2 md:right-2 flex flex-col items-end gap-1">
          {word.difficulty && (
            <Tooltip>
              <TooltipTrigger asChild>
                <span className="inline-flex">
                  <Badge className={getDifficultyColor(word.difficulty)}>
                    {word.difficulty.charAt(0)}
                  </Badge>
                </span>
              </TooltipTrigger>
              <TooltipContent>{word.difficulty}</TooltipContent>
            </Tooltip>
          )}
          {word.wordsCount && (
            <Badge className="bg-black/50 backdrop-blur-sm text-white border-0">
              {word.wordsCount} words
            </Badge>
          )}
        </div>
      </div>
      
      <div className="p-5 md:p-4">
        <h3 className="font-semibold mb-2 md:mb-1">{word.english}</h3>
        <p className="text-sm text-primary mb-4 md:mb-3">{word.polish}</p>
        
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Progress</span>
            <span className="font-medium">{word.progress}%</span>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <div 
              className="bg-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${word.progress}%` }}
            />
          </div>
        </div>
      </div>
    </Card>
  );

  const renderSection = (title: string, titlePolish: string, words: VocabularyWord[], icon: React.ReactNode, iconTooltip: string) => (
    <div className="mb-12">
      <div className="flex items-center gap-3 mb-6">
        <Tooltip>
          <TooltipTrigger asChild>
            <div>{icon}</div>
          </TooltipTrigger>
          <TooltipContent>{iconTooltip}</TooltipContent>
        </Tooltip>
        <div>
          <h2 className="text-2xl font-bold">{title}</h2>
          <p className="text-sm text-muted-foreground">{titlePolish}</p>
        </div>
        <Badge variant="secondary" className="ml-auto">
          {words.length} categories
        </Badge>
      </div>
      
      {/* Fluid responsive grid */}
      <div 
        className="grid gap-4"
        style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}
      >
        {words.map((word) => (
          <div key={word.id}>
            {renderWordCard(word)}
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      {renderSection(
        "Beginner",
        "Początkujący",
        beginnerWords,
        <div className="w-6 h-6 bg-green-500 rounded flex items-center justify-center">
          <BookOpen className="w-4 h-4 text-white" />
        </div>,
        "Beginner Level"
      )}
      
      {renderSection(
        "Intermediate",
        "Średniozaawansowany",
        intermediateWords,
        <div className="w-6 h-6 bg-amber-500 rounded flex items-center justify-center">
          <TrendingUp className="w-4 h-4 text-white" />
        </div>,
        "Intermediate Level"
      )}
      
      {renderSection(
        "Advanced",
        "Zaawansowany",
        advancedWords,
        <div className="w-6 h-6 bg-red-500 rounded flex items-center justify-center">
          <GraduationCap className="w-4 h-4 text-white" />
        </div>,
        "Advanced Level"
      )}
    </div>
  );
}
