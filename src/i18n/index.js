import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import * as RNLocalize from 'react-native-localize';

import en from './locales/en.json';
import hi from './locales/hi.json';
import ta from './locales/ta.json';
import te from './locales/te.json';
import bn from './locales/bn.json';
import ar from './locales/ar.json';
import fr from './locales/fr.json';
import es from './locales/es.json';
import am from './locales/am.json'; // Amharic (Ethiopian)
import zh from './locales/zh.json'; // Chinese

const SUPPORTED = ['en','hi','ta','te','bn','ar','fr','es','am','zh'];

const fallback = RNLocalize.findBestLanguageTag(SUPPORTED);

i18n.use(initReactI18next).init({
  resources: { en:{translation:en}, hi:{translation:hi}, ta:{translation:ta},
    te:{translation:te}, bn:{translation:bn}, ar:{translation:ar},
    fr:{translation:fr}, es:{translation:es}, am:{translation:am}, zh:{translation:zh} },
  lng: fallback?.languageTag || 'en',
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
});

export default i18n;
export const LANGUAGES = [
  { code:'en', label:'English', native:'English' },
  { code:'hi', label:'Hindi', native:'हिंदी' },
  { code:'ta', label:'Tamil', native:'தமிழ்' },
  { code:'te', label:'Telugu', native:'తెలుగు' },
  { code:'bn', label:'Bengali', native:'বাংলা' },
  { code:'ar', label:'Arabic', native:'العربية' },
  { code:'fr', label:'French', native:'Français' },
  { code:'es', label:'Spanish', native:'Español' },
  { code:'am', label:'Amharic', native:'አማርኛ' },
  { code:'zh', label:'Chinese', native:'中文' },
];
