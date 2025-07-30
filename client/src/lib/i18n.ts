import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Import translations
import en from '../../public/locales/en/translation.json';
import ko from '../../public/locales/ko/translation.json';
import es from '../../public/locales/es/translation.json';
import fr from '../../public/locales/fr/translation.json';
import de from '../../public/locales/de/translation.json';
import ja from '../../public/locales/ja/translation.json';
import zh from '../../public/locales/zh/translation.json';
import pt from '../../public/locales/pt/translation.json';
import ru from '../../public/locales/ru/translation.json';
import ar from '../../public/locales/ar/translation.json';
import it from '../../public/locales/it/translation.json';
import nl from '../../public/locales/nl/translation.json';

const resources = {
  en: { translation: en },
  ko: { translation: ko },
  es: { translation: es },
  fr: { translation: fr },
  de: { translation: de },
  ja: { translation: ja },
  zh: { translation: zh },
  pt: { translation: pt },
  ru: { translation: ru },
  ar: { translation: ar },
  it: { translation: it },
  nl: { translation: nl },
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;

export const languages = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'ko', name: '한국어', flag: '🇰🇷' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'ja', name: '日本語', flag: '🇯🇵' },
  { code: 'zh', name: '中文', flag: '🇨🇳' },
  { code: 'pt', name: 'Português', flag: '🇵🇹' },
  { code: 'ru', name: 'Русский', flag: '🇷🇺' },
  { code: 'ar', name: 'العربية', flag: '🇸🇦' },
  { code: 'it', name: 'Italiano', flag: '🇮🇹' },
  { code: 'nl', name: 'Nederlands', flag: '🇳🇱' },
];

export const rtlLanguages = ['ar'];
