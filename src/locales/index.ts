// src/locales/index.ts
import en from './en.json';

// Define supported languages
type SupportedLanguages = 'en';

// Infer type from English JSON (base structure)
export type LocaleType = typeof en;

// Now strongly type the locales
const locales: Record<SupportedLanguages, LocaleType> = {
  en,
};

// Current language (for now, hardcoded)
const currentLang: SupportedLanguages = 'en';

// Export strongly typed localStrings
export const Strings: LocaleType = locales[currentLang];
