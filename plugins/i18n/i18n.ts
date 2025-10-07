import i18n from 'i18next';
import { initReactI18next } from '@/node_modules/react-i18next';

import en from '@/main/adapter/react-native/locales/en.json';
import es from '@/main/adapter/react-native/locales/es.json';
import AsyncStorage from '@react-native-async-storage/async-storage';

import * as Localization from 'expo-localization';

const resources = {
  en: { translation: en },
  es: { translation: es },
};

const STORAGE_KEY = '@lang';

// Obtener idioma guardado o por defecto del dispositivo
const getDefaultLocale = async (): Promise<string> => {
  try {
    const stored = await AsyncStorage.getItem(STORAGE_KEY);
    if (stored === 'es' || stored === 'en') return stored;

    const locales = Localization.getLocales();
    const deviceLang = locales.length > 0 ? locales[0].languageCode : 'en';
    return deviceLang === 'es' || deviceLang === 'en' ? deviceLang : 'en';
  } catch (e) {
    return 'en';
  }
};

// Guardar idioma seleccionado
const setLocale = async (lang: string) => {
  if (lang === 'es' || lang === 'en') {
    await AsyncStorage.setItem(STORAGE_KEY, lang);
    await i18n.changeLanguage(lang);
  }
};

const initI18n = async () => {
  const lng = await getDefaultLocale();
  console.log('i18n init with lang:', lng);
  await i18n.use(initReactI18next).init({
    resources,
    lng,
    fallbackLng: 'es',
    interpolation: { escapeValue: false },
  });
};

export { i18n, initI18n, setLocale };
