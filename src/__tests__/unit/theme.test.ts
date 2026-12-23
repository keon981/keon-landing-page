import { afterEach, describe, expect, it, vi } from 'vite-plus/test'

import { toggleTheme } from '@/components/layout/theme'
import Home from '@/components/views/home/home.astro'

import { renderAstro } from '../render-astro'

interface PageOptions {
  storedTheme?: string
  prefersDark?: boolean
}

async function openPage({ storedTheme, prefersDark = false }: PageOptions) {
  const { window, document } = await renderAstro(Home, '/', {
    // Runs the inline theme script of the layout.
    runScripts: 'dangerously',
    beforeParse(window) {
      window.matchMedia = () => ({ matches: prefersDark }) as MediaQueryList
      if (storedTheme) window.localStorage.setItem('theme', storedTheme)
    },
  })
  vi.stubGlobal('document', document)
  return { window, root: document.documentElement }
}

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('theme', () => {
  it('defaults to light when no preference', async () => {
    const { root } = await openPage({})
    expect(root).not.toHaveClass('dark')
  })

  it('follows the system preference', async () => {
    const { root } = await openPage({ prefersDark: true })
    expect(root).toHaveClass('dark')
  })

  it('prefers the stored theme over the system preference', async () => {
    const { root } = await openPage({ storedTheme: 'light', prefersDark: true })
    expect(root).not.toHaveClass('dark')
  })

  it('toggles the dark class and persists it', async () => {
    const { window, root } = await openPage({})
    toggleTheme()
    expect(root).toHaveClass('dark')
    await vi.waitFor(() =>
      expect(window.localStorage.getItem('theme')).toBe('dark'),
    )

    toggleTheme()
    expect(root).not.toHaveClass('dark')
    await vi.waitFor(() =>
      expect(window.localStorage.getItem('theme')).toBe('light'),
    )
  })
})
