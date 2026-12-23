import { describe, expect, it } from 'vite-plus/test'

import { ui } from '@/assets/i18n/ui'
import { getLangFromUrl, useTranslations } from '@/lib/i18n'

describe('ui', () => {
  it('has the same keys in both languages', () => {
    expect(Object.keys(ui.en)).toEqual(Object.keys(ui['zh-TW']))
  })

  it('has no empty English text', () => {
    const emptyKeys = Object.entries(ui.en)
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
    expect(zh('hero.name')).toBe('我是柯均翰')
    expect(en('hero.name')).toBe('I\'m Keon Ke')
  })

  it('keeps an intentionally empty text', () => {
    expect(zh('footer.title')).toBe('')
  })
})
