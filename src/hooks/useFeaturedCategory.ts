
import { useNavigate } from 'react-router-dom';

/**
 * Rozszerzony interfejs dla obiektu kategorii, zawierający dodatkowe pola do wyświetlania.
 */
interface Category {
  id: string;
  slug: string;
  polish: string; // Polska nazwa kategorii, np. "Podróże i miejsca"
  description: string; // Krótki opis do wyświetlenia w banerze
  progress: number;
  lastActivity: string; // Data w formacie ISO lub timestamp
}

/**
 * Customowy hook, który dostarcza logikę dla banera "Kategorii wyróżnionej".
 * Wybiera kategorię do polecenia i obsługuje nawigację.
 * @returns Obiekt z funkcją `getFeaturedCategory` i `handleStartLearning`.
 */
export const useFeaturedCategory = () => {
  const navigate = useNavigate();

  /**
   * Wybiera polecaną kategorię zgodnie z logiką:
   * 1. Priorytet dla kategorii nierozpoczętych (progress === 0).
   * 2. Jeśli wszystkie są rozpoczęte, wybiera tę najdawniej używaną (najstarsza `lastActivity`), która nie jest jeszcze ukończona.
   *
   * @param categories - Tablica obiektów kategorii użytkownika.
   * @returns Obiekt polecanej kategorii lub `null`, jeśli wszystkie kategorie są ukończone.
   */
  const getFeaturedCategory = (categories: Category[]): Category | null => {
    // 1. Znajdź kategorie nierozpoczęte (progress === 0)
    const unstartedCategories = categories.filter(c => c.progress === 0);
    if (unstartedCategories.length > 0) {
      // Zwróć pierwszą z brzegu. Można tu dodać logikę losowania lub wyboru na podstawie innych kryteriów.
      return unstartedCategories[0];
    }

    // 2. Jeśli nie ma nierozpoczętych, znajdź te w toku (progress > 0 i < 100)
    const inProgressCategories = categories.filter(c => c.progress > 0 && c.progress < 100);
    if (inProgressCategories.length > 0) {
      // Sortuj kategorie w toku według `lastActivity` od najstarszej do najnowszej
      const sortedInProgress = [...inProgressCategories].sort((a, b) =>
        new Date(a.lastActivity).getTime() - new Date(b.lastActivity).getTime()
      );
      // Zwróć najdawniej używaną
      return sortedInProgress[0];
    }

    // Zwróć null, jeśli wszystkie kategorie są ukończone lub lista jest pusta
    return null;
  };

  /**
   * Przekierowuje użytkownika do strony nauki polecanej kategorii.
   * Jeśli kategoria nie zostanie znaleziona (np. wszystkie są ukończone),
   * przekierowuje do ogólnej strony z listą kategorii.
   *
   * @param category - Obiekt polecanej kategorii lub `null`.
   */
  const handleStartLearning = (category: Category | null) => {
    if (category) {
      navigate(`/category/${category.slug}`);
    } else {
      navigate('/categories');
    }
  };

  return { getFeaturedCategory, handleStartLearning };
};
