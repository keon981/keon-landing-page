import { describe, expect, it } from 'vite-plus/test'

import Home from '@/components/views/home/home.astro'

import { renderAstro } from '../render-astro'

describe('Home', () => {
  it.each([
    ['/', 'zh-Hant', '柯均翰 Keon Ke｜網頁前端工程師'],
    ['/en/', 'en', 'Keon Ke | Front-End Engineer'],
  ] as const)('sets lang and SEO text at %s', async (path, lang, ogTitle) => {
    const { document } = await renderAstro(Home, path)
    expect(document.documentElement).toHaveAttribute('lang', lang)
    expect(document.title).toBe('Keon Ke')
    expect(document.querySelector('meta[property="og:title"]')).toHaveAttribute(
      'content',
      ogTitle,
    )
  })

  it('has a target for every in-page link', async () => {
    const { document } = await renderAstro(Home, '/')
    const hashes = [...document.querySelectorAll('a[href^="#"]')].map(link =>
      link.getAttribute('href')!,
    )
    expect(hashes.length).toBeGreaterThan(0)
    for (const hash of hashes) {
      expect(document.querySelector(hash), hash).not.toBeNull()
    }
  })

  it('does not hydrate any React component', async () => {
    const { document } = await renderAstro(Home, '/')
    expect(document.querySelector('astro-island')).toBeNull()
  })
})
