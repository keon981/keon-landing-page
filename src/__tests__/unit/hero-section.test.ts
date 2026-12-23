import { describe, expect, it } from 'vite-plus/test'

import HeroSection from '@/components/views/home/hero-section.astro'

import { renderAstro } from '../render-astro'

describe('HeroSection', () => {
  it('renders name and github link', async () => {
    const { view } = await renderAstro(HeroSection, '/')
    expect(view.getByText(/我是柯均翰/)).toBeInTheDocument()
    expect(view.getByRole('link', { name: 'GitHub' })).toHaveAttribute(
      'href',
      'https://github.com/keon981',
    )
  })

  it('renders English at /en/', async () => {
    const { view } = await renderAstro(HeroSection, '/en/')
    expect(view.getByText(/I'm Keon Ke/)).toBeInTheDocument()
  })

  it('contains the first role before any script runs', async () => {
    const { document } = await renderAstro(HeroSection, '/')
    const typing = document.querySelector<HTMLElement>('[data-typing-text]')!
    expect(typing).toHaveTextContent('網頁前端工程師')
    expect(JSON.parse(typing.dataset.typingText!)).toEqual([
      '網頁前端工程師',
      'React 開發者',
    ])
  })

  it('contains the skills marquee pinned inside the hero', async () => {
    const { document } = await renderAstro(HeroSection, '/')
    expect(document.querySelector('#about #skills')).toBeInTheDocument()
  })
})
