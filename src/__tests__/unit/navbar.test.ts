import { fireEvent, within } from '@testing-library/dom'
import { afterEach, describe, expect, it, vi } from 'vite-plus/test'

import { initNavbar } from '@/components/layout/navbar'
import Navbar from '@/components/layout/navbar.astro'

import { renderAstro } from '../render-astro'

async function setupNavbar() {
  const { window, document, view } = await renderAstro(Navbar, '/')
  vi.stubGlobal('window', window)
  vi.stubGlobal('document', document)
  initNavbar(document.querySelector<HTMLElement>('[data-navbar]')!)

  return {
    document,
    burger: view.getByRole('button', { name: '開啟選單' }),
    menu: document.querySelector<HTMLElement>('[data-navbar-menu]')!,
    bar: document.querySelector<HTMLElement>('[data-navbar-bar]')!,
    scrollTo(y: number) {
      Object.defineProperty(window, 'scrollY', { value: y, writable: true })
      fireEvent.scroll(window as unknown as Window)
    },
  }
}

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('Navbar markup', () => {
  it('renders anchor links to all sections', async () => {
    const { document } = await renderAstro(Navbar, '/')
    const nav = within(document.querySelector('nav')!)
    for (const [name, href] of [
      ['關於', '#about'],
      ['技能', '#skills'],
      ['經歷', '#experience'],
      ['專案', '#projects'],
      ['聯絡我', '#contact'],
    ]) {
      expect(nav.getByRole('link', { name })).toHaveAttribute('href', href)
    }
  })

  it('renders logo and theme toggle', async () => {
    const { view } = await renderAstro(Navbar, '/')
    expect(view.getByText('K.')).toBeInTheDocument()
    expect(
      view.getByRole('button', { name: 'toggle theme' }),
    ).toBeInTheDocument()
  })

  it.each([
    ['/', 'EN', '/en/'],
    ['/en/', '中', '/'],
  ] as const)('links %s to the other language', async (path, label, href) => {
    const { view } = await renderAstro(Navbar, path)
    const link = view.getByRole('link', { name: 'toggle language' })
    expect(link).toHaveTextContent(label)
    expect(link).toHaveAttribute('href', href)
  })
})

describe('initNavbar', () => {
  it('toggles the mobile menu with the burger', async () => {
    const { burger, menu } = await setupNavbar()
    expect(menu).toHaveAttribute('hidden')
    expect(burger).toHaveAttribute('aria-expanded', 'false')

    fireEvent.click(burger)
    expect(menu).not.toHaveAttribute('hidden')
    expect(burger).toHaveAttribute('aria-expanded', 'true')

    fireEvent.click(burger)
    expect(menu).toHaveAttribute('hidden')
  })

  it('closes the menu when clicking outside or on a link', async () => {
    const { document, burger, menu } = await setupNavbar()
    fireEvent.click(burger)
    fireEvent.mouseDown(menu)
    expect(menu).not.toHaveAttribute('hidden')
    fireEvent.mouseDown(document.body)
    expect(menu).toHaveAttribute('hidden')

    fireEvent.click(burger)
    fireEvent.click(within(menu).getByText('經歷'))
    expect(menu).toHaveAttribute('hidden')
  })

  it('hides on scroll down and shows on scroll up', async () => {
    const { bar, scrollTo } = await setupNavbar()
    scrollTo(500)
    expect(bar).toHaveAttribute('data-hidden')
    scrollTo(200)
    expect(bar).not.toHaveAttribute('data-hidden')
  })

  it('stays visible near the top and closes the menu on scroll', async () => {
    const { bar, burger, menu, scrollTo } = await setupNavbar()
    fireEvent.click(burger)
    scrollTo(100)
    expect(bar).not.toHaveAttribute('data-hidden')
    expect(menu).toHaveAttribute('hidden')
  })
})
