import { describe, expect, it } from 'vite-plus/test'

import LoadingScreen from '@/components/layout/loading-screen.astro'

import { renderAstro } from '../render-astro'

async function openPage(type: string, referrer?: string) {
  const { document } = await renderAstro(LoadingScreen, '/en/', {
    runScripts: 'dangerously',
    referrer,
    beforeParse(window) {
      window.performance.getEntriesByType = () => [
        { type } as PerformanceNavigationTiming,
      ]
    },
  })
  return document.documentElement
}

describe('LoadingScreen', () => {
  it('renders a loading status', async () => {
    const { view } = await renderAstro(LoadingScreen, '/')
    expect(view.getByRole('status', { name: 'loading' })).toHaveTextContent(
      'LOADING',
    )
  })

  it('stays hidden without JavaScript', async () => {
    const { document } = await renderAstro(LoadingScreen, '/')
    expect(document.documentElement).not.toHaveAttribute('data-loading')
  })

  it.each([
    ['on a direct visit', 'navigate', undefined],
    ['when coming from another site', 'navigate', 'https://github.com/'],
    ['on reload after switching language', 'reload', 'https://example.com/'],
  ])('shows %s', async (_, type, referrer) => {
    expect(await openPage(type, referrer)).toHaveAttribute('data-loading')
  })

  it('does not show again when switching language', async () => {
    const root = await openPage('navigate', 'https://example.com/')
    expect(root).not.toHaveAttribute('data-loading')
  })
})
