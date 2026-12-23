import { describe, expect, it } from 'vite-plus/test'

import Footer from '@/components/layout/footer.astro'

import { renderAstro } from '../render-astro'

describe('Footer', () => {
  it('renders mailto and github links', async () => {
    const { view } = await renderAstro(Footer, '/')
    expect(view.getByRole('link', { name: '寫信給我' })).toHaveAttribute(
      'href',
      'mailto:h21816595@gmail.com',
    )
    expect(view.getByRole('link', { name: 'GitHub' })).toHaveAttribute(
      'href',
      'https://github.com/keon981',
    )
  })

  it('shows current year and quick links', async () => {
    const { view } = await renderAstro(Footer, '/')
    const year = new Date().getFullYear()
    expect(view.getByText(`© ${year} 柯均翰`)).toBeInTheDocument()
    expect(view.getByText('快速連結')).toBeInTheDocument()
    expect(view.getByRole('link', { name: '經歷' })).toHaveAttribute(
      'href',
      '#experience',
    )
  })

  it('renders English at /en/', async () => {
    const { view } = await renderAstro(Footer, '/en/')
    const year = new Date().getFullYear()
    expect(view.getByText(`© ${year} Keon Ke`)).toBeInTheDocument()
    expect(view.getByRole('link', { name: 'Email Me' })).toBeInTheDocument()
  })
})
