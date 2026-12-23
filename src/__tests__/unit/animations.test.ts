import { JSDOM } from 'jsdom'
import { animate, hover, inView, press } from 'motion'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vite-plus/test'

import { initAnimations } from '@/components/views/home/animations'
import Home from '@/components/views/home/home.astro'

import { renderAstro } from '../render-astro'

vi.mock('motion', () => ({
  animate: vi.fn(),
  hover: vi.fn(),
  inView: vi.fn(),
  press: vi.fn(),
}))

function stubReducedMotion(matches: boolean) {
  vi.stubGlobal('matchMedia', () => ({ matches }))
}

function loadBody(html: string) {
  vi.stubGlobal('document', new JSDOM(html).window.document)
}

beforeEach(() => stubReducedMotion(false))

afterEach(() => {
  vi.clearAllMocks()
  vi.unstubAllGlobals()
})

describe('initAnimations', () => {
  it('plays an entrance with the delay from the markup', () => {
    loadBody(`<p data-enter="fade-up" data-delay="0.3"></p>`)
    initAnimations()
    expect(animate).toHaveBeenCalledExactlyOnceWith(
      document.querySelector('p'),
      { opacity: [0, 1], y: [20, 0] },
      { duration: 0.5, ease: 'easeOut', delay: 0.3 },
    )
  })

  it('defaults to no delay', () => {
    loadBody(`<p data-enter="fade"></p>`)
    initAnimations()
    expect(vi.mocked(animate).mock.calls[0][2]).toMatchObject({ delay: 0 })
  })

  it('does nothing when reduced motion is preferred', () => {
    stubReducedMotion(true)
    loadBody(`<p data-enter="fade"></p><p data-reveal></p>`)
    initAnimations()
    for (const mock of [animate, hover, inView, press]) {
      expect(mock).not.toHaveBeenCalled()
    }
  })

  // An unknown name would leave its element hidden by the CSS in global.css.
  it('plays every entrance used on the home page', async () => {
    const home = await renderAstro(Home, '/')
    vi.stubGlobal('document', home.document)
    const elements = [...document.querySelectorAll('[data-enter]')]
    initAnimations()
    const animated = vi.mocked(animate).mock.calls.map(call => call[0])
    expect(elements.length).toBeGreaterThan(0)
    expect(new Set<unknown>(animated)).toEqual(new Set(elements))
    expect(animated).toHaveLength(elements.length)
  })
})
