import { describe, expect, it } from 'vite-plus/test'

import { skills } from '@/assets/data/skills'
import SkillsMarquee from '@/components/views/home/skills-marquee.astro'

import { renderAstro } from '../render-astro'

describe('SkillsMarquee', () => {
  it('has 16 skills', () => {
    expect(skills).toHaveLength(16)
  })

  it('renders every skill with an icon', async () => {
    const { view } = await renderAstro(SkillsMarquee, '/')
    for (const { name } of skills) {
      const [item] = view.getAllByText(name)
      expect(item.querySelector('svg'), name).not.toBeNull()
    }
  })

  it('hides the duplicated copy from assistive technology', async () => {
    const { document } = await renderAstro(SkillsMarquee, '/')
    const [first, second] = document.querySelectorAll('#skills > div > div')
    expect(first).not.toHaveAttribute('aria-hidden')
    expect(second).toHaveAttribute('aria-hidden', 'true')
    expect(second.textContent).toBe(first.textContent)
  })
})
