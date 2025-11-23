import { useTranslation } from 'react-i18next';
import { Card, CardHeader, CardTitle, CardContent } from "./ui/card";
import { Trophy, Star, Target } from 'lucide-react';

// Definicja typów
interface Achievement {
  id: string;
  titleKey: string;
  descriptionKey: string;
  icon: React.ElementType;
}

// Dane osiągnięć z kluczami do tłumaczeń
const achievementsData: Achievement[] = [
  {
    id: '1',
    titleKey: 'recentWins.weekWarrior.title',
    descriptionKey: 'recentWins.weekWarrior.description',
    icon: Trophy,
  },
  {
    id: '2',
    titleKey: 'recentWins.quickLearner.title',
    descriptionKey: 'recentWins.quickLearner.description',
    icon: Star,
  },
  {
    id: '3',
    titleKey: 'recentWins.perfectScore.title',
    descriptionKey: 'recentWins.perfectScore.description',
    icon: Target,
  },
];

const RecentWins = () => {
  const { t } = useTranslation();

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('recentWins.title', 'Recent Achievements')}</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-4">
          {achievementsData.map((achievement) => (
            <li key={achievement.id} className="flex items-center space-x-4">
              <achievement.icon className="h-6 w-6 text-yellow-500" />
              <div>
                <p className="font-semibold">{t(achievement.titleKey)}</p>
                <p className="text-sm text-muted-foreground">{t(achievement.descriptionKey)}</p>
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
};

export default RecentWins;
