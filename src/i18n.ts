import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    debug: true,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
    resources: {
      en: {
        translation: {
          home: {
            title: 'Home',
          },
          favorites: {
            title: 'Favorites',
            description: 'Your favorite word categories in one place.',
            empty: {
              title: 'No Favorite Categories',
              description: 'Add categories to your favorites to see them here.',
            },
          },
          categories: {
            title: 'Categories',
            description: 'Browse all available word categories.',
          },
          allWords: {
            title: 'All Words',
            description: 'Browse and learn from a comprehensive list of word categories.'
          },
          achievements: {
            pageTitle: 'Achievements',
            pageDescription: 'Track your progress and unlock new milestones.',
            progress: 'Progress',
            unlocked: 'UNLOCKED!',
            sections: {
              words: 'Word Learning',
              categories: 'Category Completion',
              mastery: 'Mastery & Perfection',
            },
            words10: { title: 'First Steps', description: 'Learn 10 new words.' },
            words50: { title: 'Word Enthusiast', description: 'Learn 50 new words.' },
            words100: { title: 'Word Master', description: 'Learn 100 new words.' },
            words500: { title: 'Lexicon Legend', description: 'Learn 500 new words.' },
            category1: { title: 'Explorer', description: 'Complete your first category.' },
            category5: { title: 'Adventurer', description: 'Complete 5 different categories.' },
            category10: { title: 'Conqueror', description: 'Complete 10 different categories.' },
            masterBeginner: { title: 'Beginner\'s Luck', description: 'Master a beginner level category.' },
            masterAdvanced: { title: 'Brainiac', description: 'Master an advanced level category.' },
            perfectScore: { title: 'Perfectionist', description: 'Get a perfect score in 10 quizzes.' },
          },
          settings: {
            title: 'Settings',
            description: 'Manage your account and app settings.',
            account: {
              title: 'Account',
              username: 'Username',
              usernameValue: 'YourUsername',
              email: 'Email',
              emailValue: 'your.email@example.com',
              editProfile: 'Edit Profile'
            },
            notifications: {
              title: 'Notifications',
              push: 'Push Notifications',
              email: 'Email Notifications'
            },
            appearance: {
              title: 'Appearance',
              darkMode: 'Dark Mode',
              language: 'Language',
              languageValue: 'English',
              changeLanguage: 'Change Language'
            },
            privacy: {
              title: 'Privacy & Security',
              changePassword: 'Change Password',
              twoFactor: 'Two-Factor Authentication'
            },
            help: {
              title: 'Help & Support',
              contact: 'Contact Support',
              faq: 'FAQ'
            }
          }
        }
      },
      pl: {
        translation: {
          home: {
            title: 'Dom',
          },
          favorites: {
            title: 'Ulubione',
            description: 'Twoje ulubione kategorie słówek w jednym miejscu.',
            empty: {
              title: 'Brak ulubionych kategorii',
              description: 'Dodaj kategorie do ulubionych, aby zobaczyć je tutaj.',
            },
          },
          categories: {
            title: 'Kategorie',
            description: 'Przeglądaj wszystkie dostępne kategorie słówek.',
          },
          allWords: {
            title: 'Wszystkie słówka',
            description: 'Przeglądaj i ucz się z obszernej listy kategorii słówek.'
          },
          achievements: {
            pageTitle: 'Osiągnięcia',
            pageDescription: 'Śledź swoje postępy i odblokowuj nowe kamienie milowe.',
            progress: 'Postęp',
            unlocked: 'ODBLOKOWANO!',
            sections: {
              words: 'Nauka słówek',
              categories: 'Ukończenie kategorii',
              mastery: 'Mistrzostwo i doskonałość',
            },
            words10: { title: 'Pierwsze kroki', description: 'Naucz się 10 nowych słówek.' },
            words50: { title: 'Entuzjasta Słówek', description: 'Naucz się 50 nowych słówek.' },
            words100: { title: 'Mistrz Słówek', description: 'Naucz się 100 nowych słówek.' },
            words500: { title: 'Legenda Leksykonu', description: 'Naucz się 500 nowych słówek.' },
            category1: { title: 'Odkrywca', description: 'Ukończ swoją pierwszą kategorię.' },
            category5: { title: 'Podróżnik', description: 'Ukończ 5 różnych kategorii.' },
            category10: { title: 'Zdobywca', description: 'Ukończ 10 różnych kategorii.' },
            masterBeginner: { title: 'Szczęście początkującego', description: 'Opanuj kategorię na poziomie początkującym.' },
            masterAdvanced: { title: 'Mózgowiec', description: 'Opanuj kategorię na poziomie zaawansowanym.' },
            perfectScore: { title: 'Perfekcjonista', description: 'Zdobądź doskonały wynik w 10 quizach.' },
          },
          settings: {
            title: 'Ustawienia',
            description: 'Zarządzaj swoim kontem i ustawieniami aplikacji.',
            account: {
              title: 'Konto',
              username: 'Nazwa użytkownika',
              usernameValue: 'TwojaNazwa',
              email: 'Email',
              emailValue: 'twoj.email@example.com',
              editProfile: 'Edytuj profil'
            },
            notifications: {
              title: 'Powiadomienia',
              push: 'Powiadomienia push',
              email: 'Powiadomienia e-mail'
            },
            appearance: {
              title: 'Wygląd',
              darkMode: 'Tryb ciemny',
              language: 'Język',
              languageValue: 'Polski',
              changeLanguage: 'Zmień język'
            },
            privacy: {
              title: 'Prywatność i bezpieczeństwo',
              changePassword: 'Zmień hasło',
              twoFactor: 'Uwierzytelnianie dwuskładnikowe'
            },
            help: {
              title: 'Pomoc i wsparcie',
              contact: 'Skontaktuj się z pomocą',
              faq: 'Często zadawane pytania'
            }
          }
        }
      }
    }
  });

export default i18n;