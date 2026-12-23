import { defaultLang, ui } from '@/assets/i18n/ui'

export type Lang = keyof typeof ui
type Translations = (typeof ui)[typeof defaultLang]

export function getLangFromUrl(url: URL): Lang {
  const [, lang] = url.pathname.split('/')
  if (lang in ui) return lang as Lang
  return defaultLang
}

// eslint-disable-next-line react/no-unnecessary-use-prefix -- name from the Astro i18n recipe
export function useTranslations(lang: Lang): Translations {
  return ui[lang]
}
