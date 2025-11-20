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