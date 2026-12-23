import { JSDOM } from 'jsdom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vite-plus/test'

function stubPage(html: string, fontsReady: Promise<unknown>) {
  const { document } = new JSDOM(html).window
  Object.defineProperty(document, 'fonts', { value: { ready: fontsReady } })
  vi.stubGlobal('document', document)
  return document.documentElement
}

beforeEach(() => {
  vi.resetModules()
  vi.useFakeTimers()
})

afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

describe('pageReady', () => {
  it('keeps the loading screen for at least 300ms', async () => {
    const root = stubPage('<html data-loading>', Promise.resolve())
    await import('@/components/views/home/page-ready')
    await vi.advanceTimersByTimeAsync(299)
    expect(root).toHaveAttribute('data-loading')
    await vi.advanceTimersByTimeAsync(1)
    expect(root).not.toHaveAttribute('data-loading')
  })

  it('waits for slow fonts', async () => {
    const fonts = Promise.withResolvers<void>()
    const root = stubPage('<html data-loading>', fonts.promise)
    const { pageReady } = await import('@/components/views/home/page-ready')
    await vi.advanceTimersByTimeAsync(5000)
    expect(root).toHaveAttribute('data-loading')
    fonts.resolve()
    await pageReady
    expect(root).not.toHaveAttribute('data-loading')
  })

  it('resolves right away when there is no loading screen', async () => {
    stubPage('<html>', new Promise(() => {}))
    const { pageReady } = await import('@/components/views/home/page-ready')
    await expect(pageReady).resolves.toBeUndefined()
  })
})
