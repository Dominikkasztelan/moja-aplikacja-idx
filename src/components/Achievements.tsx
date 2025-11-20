import { useTranslation } from 'react-i18next';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "./ui/card";
import { Progress } from "./ui/progress";
import { Trophy, Star, BookOpen, Target, BrainCircuit } from 'lucide-react';

interface Achievement {
  id: string;
  titleKey: string;
  descriptionKey: string;
  icon: React.ElementType;
  currentProgress: number;
  goal: number;
}

const wordAchievements: Achievement[] = [
  { id: 'words10', titleKey: 'achievements.words10.title', descriptionKey: 'achievements.words10.description', icon: Star, currentProgress: 10, goal: 10 },
  { id: 'words50', titleKey: 'achievements.words50.title', descriptionKey: 'achievements.words50.description', icon: Star, currentProgress: 42, goal: 50 },
  { id: 'words100', titleKey: 'achievements.words100.title', descriptionKey: 'achievements.words100.description', icon: Star, currentProgress: 42, goal: 100 },
  { id: 'words500', titleKey: 'achievements.words500.title', descriptionKey: 'achievements.words500.description', icon: Trophy, currentProgress: 42, goal: 500 },
];

const categoryAchievements: Achievement[] = [
  { id: 'category1', titleKey: 'achievements.category1.title', descriptionKey: 'achievements.category1.description', icon: BookOpen, currentProgress: 1, goal: 1 },
  { id: 'category5', titleKey: 'achievements.category5.title', descriptionKey: 'achievements.category5.description', icon: BookOpen, currentProgress: 3, goal: 5 },
  { id: 'category10', titleKey: 'achievements.category10.title', descriptionKey: 'achievements.category10.description', icon: Trophy, currentProgress: 3, goal: 10 },
];

const masteryAchievements: Achievement[] = [
    { id: 'masterBeginner', titleKey: 'achievements.masterBeginner.title', descriptionKey: 'achievements.masterBeginner.description', icon: BrainCircuit, currentProgress: 1, goal: 1 },
    { id: 'masterAdvanced', titleKey: 'achievements.masterAdvanced.title', descriptionKey: 'achievements.masterAdvanced.description', icon: BrainCircuit, currentProgress: 0, goal: 1 },
    { id: 'perfectScore', titleKey: 'achievements.perfectScore.title', descriptionKey: 'achievements.perfectScore.description', icon: Target, currentProgress: 8, goal: 10 },
];

const AchievementCard = ({ ach }: { ach: Achievement }) => {
  const { t } = useTranslation();
  const isUnlocked = ach.currentProgress >= ach.goal;

  return (
    <Card className={`transition-all flex flex-col ${isUnlocked ? 'border-primary bg-card/80' : 'bg-card/50'}`}>
      <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-2">
        <ach.icon className={`w-10 h-10 ${isUnlocked ? 'text-primary' : 'text-muted-foreground'}`} />
        <div className="flex-1">
          <CardTitle className="text-lg">{t(ach.titleKey)}</CardTitle>
          <CardDescription>{t(ach.descriptionKey)}</CardDescription>
        </div>
      </CardHeader>
      <CardContent className="flex flex-col flex-1 justify-end">
        <div className="flex items-center justify-between text-sm mt-4 mb-2">
            <span className="text-muted-foreground">{t('achievements.progress', 'Progress')}</span>
            <span className="font-medium">{`${ach.currentProgress} / ${ach.goal}`}</span>
        </div>
        <Progress value={(ach.currentProgress / ach.goal) * 100} className="h-2" />
          {isUnlocked && (
            <div className="text-xs font-semibold text-primary mt-2 text-right">{t('achievements.unlocked', 'UNLOCKED!')}</div>
        )}
      </CardContent>
    </Card>
  );
};

const AchievementSection = ({ titleKey, achievements }: { titleKey: string, achievements: Achievement[] }) => {
    const { t } = useTranslation();
    return (
        <div className="space-y-4">
            <h2 className="text-2xl font-semibold tracking-tight">{t(titleKey)}</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {achievements.map((ach) => <AchievementCard key={ach.id} ach={ach} />)}
            </div>
        </div>
    )
}

export default function Achievements() {
  const { t } = useTranslation();

  return (
    <div className="max-w-7xl mx-auto space-y-8 p-4 md:p-8">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold">{t('achievements.pageTitle', 'Achievements')}</h1>
        <p className="text-muted-foreground">{t('achievements.pageDescription', 'Track your progress and unlock new milestones.')}</p>
      </div>
      
      <AchievementSection titleKey="achievements.sections.words" achievements={wordAchievements} />
      <AchievementSection titleKey="achievements.sections.categories" achievements={categoryAchievements} />
      <AchievementSection titleKey="achievements.sections.mastery" achievements={masteryAchievements} />

    </div>
  );
}