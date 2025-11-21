
import { useNavigate } from 'react-router-dom';

/**
 * Interfejs dla obiektu kategorii.
 */
interface Category {
  id: string;
  slug: string;
  progress: number;
  lastActivity: string; // Data w formacie ISO lub timestamp
}

/**
 * Customowy hook, który dostarcza logikę do przycisku "Kontynuuj naukę".
 * @returns Obiekt z funkcją `handleContinueLearning`.
 */
export const useContinueLearning = () => {
  const navigate = useNavigate();

  /**
   * Przekierowuje użytkownika do ostatnio aktywnej, nieukończonej kategorii
   * lub do listy wszystkich kategorii, jeśli żadna nie spełnia kryteriów.
   *
   * @param categories - Tablica obiektów kategorii użytkownika.
   */
  const handleContinueLearning = (categories: Category[]) => {
    // 1. Sortuj kategorie według `lastActivity` (od najnowszej do najstarszej).
    const sortedCategories = [...categories].sort((a, b) => 
      new Date(b.lastActivity).getTime() - new Date(a.lastActivity).getTime()
    );

    // 2. Znajdź pierwszą kategorię z postępem mniejszym niż 100%.
    const categoryToContinue = sortedCategories.find(
      (category) => category.progress < 100
    );

    // 3. Jeśli znaleziono kategorię, przekieruj do niej.
    if (categoryToContinue) {
      navigate(`/category/${categoryToContinue.slug}`);
    } else {
      // 4. W przeciwnym razie, przekieruj do strony z listą kategorii.
      navigate('/categories');
    }
  };

  return { handleContinueLearning };
};
