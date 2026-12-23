import { defaultLang, translations } from '@/assets/i18n/ui'

export type Lang = keyof typeof translations
type Translations = (typeof translations)[typeof defaultLang]

export function getLangFromUrl(url: URL): Lang {
  const [, lang] = url.pathname.split('/')
  if (lang in translations) return lang as Lang
  return defaultLang
}

// eslint-disable-next-line react/no-unnecessary-use-prefix -- name from the Astro i18n recipe
export function useTranslations(lang: Lang): Translations {
  return translations[lang]
}
