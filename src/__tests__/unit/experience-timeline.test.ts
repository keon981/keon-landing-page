import { describe, expect, it } from 'vite-plus/test'

import ExperienceTimeline from '@/components/views/home/experience-timeline.astro'

import { renderAstro } from '../render-astro'

describe('ExperienceTimeline', () => {
  it('renders role, company and period', async () => {
    const { view } = await renderAstro(ExperienceTimeline, '/')
    expect(view.getByText('前端工程師')).toBeInTheDocument()
    expect(view.getByText('長佳智能股份有限公司')).toBeInTheDocument()
    expect(view.getByText('2023.04 – 2026.06')).toBeInTheDocument()
  })

  it('renders all 5 bullets in order', async () => {
    const { document } = await renderAstro(ExperienceTimeline, '/')
    const bullets = [...document.querySelectorAll('ul > li')]
    expect(bullets).toHaveLength(5)
    expect(bullets[0].textContent).toMatch(/^專案主導與從 0 到 1 交付/)
    expect(bullets[4].textContent).toMatch(/^系統設計與 API 規格制定/)
  })

  it('renders English at /en/', async () => {
    const { view, document } = await renderAstro(ExperienceTimeline, '/en/')
    expect(view.getByText('Ever Fortune.AI Co., Ltd.')).toBeInTheDocument()
    expect(document.querySelectorAll('ul > li')).toHaveLength(5)
  })
})
