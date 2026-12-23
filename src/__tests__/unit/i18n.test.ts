import { describe, expect, it } from 'vite-plus/test'

import { translations } from '@/assets/i18n/ui'
import { getLangFromUrl, useTranslations } from '@/lib/i18n'

function flatten(node: object, prefix = ''): [string, string][] {
  return Object.entries(node).flatMap(([key, value]): [string, string][] =>
    typeof value === 'string'
      ? [[prefix + key, value]]
      : flatten(value, `${prefix}${key}.`),
  )
}

describe('ui', () => {
  it('has the same keys in both languages', () => {
    const keys = flatten(translations.en).map(([key]) => key)
    expect(keys).toEqual(flatten(translations['zh-TW']).map(([key]) => key))
  })

  it('has no empty English text', () => {
    const emptyKeys = flatten(translations.en)
      .filter(([, text]) => text.trim() === '')
      .map(([key]) => key)
    expect(emptyKeys).toEqual([])
  })
})

describe('getLangFromUrl', () => {
  it.each([
    ['/', 'zh-TW'],
    ['/en/', 'en'],
    ['/en', 'en'],
    ['/unknown/', 'zh-TW'],
  ])('resolves %s to %s', (path, lang) => {
    expect(getLangFromUrl(new URL(path, 'https://example.com'))).toBe(lang)
  })
})

describe('useTranslations', () => {
  const zh = useTranslations('zh-TW')
  const en = useTranslations('en')

  it('returns the text of the given language', () => {
    expect(zh.hero.name).toBe('我是柯均翰')
    expect(en.hero.name).toBe('I\'m Keon Ke')
  })

  it('keeps an intentionally empty text', () => {
    expect(zh.footer.title).toBe('')
  })
})
