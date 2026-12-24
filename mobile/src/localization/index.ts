import { en } from './en';

export const defaultLocale = 'en' as const;
export const activeLocales = ['en'] as const;
export type Locale = (typeof activeLocales)[number];
export type TranslationKey = keyof typeof en;

const dictionaries = { en } satisfies Record<Locale, typeof en>;

export function translate(key: TranslationKey, locale: Locale = defaultLocale): string {
  return dictionaries[locale][key];
}

export const localeDirection: Record<Locale, 'ltr' | 'rtl'> = { en: 'ltr' };
