import { describe, expect, it } from 'vite-plus/test'

import ProjectsSection from '@/components/views/home/projects-section.astro'

import { renderAstro } from '../render-astro'

describe('ProjectsSection', () => {
  it('renders the 3 projects', async () => {
    const { view } = await renderAstro(ProjectsSection, '/')
    expect(view.getByText('癌症放射治療 AI')).toBeInTheDocument()
    expect(view.getByText('Kreads 社群平台')).toBeInTheDocument()
    expect(view.getByText('Kreads 管理後台')).toBeInTheDocument()
  })

  it('disables the code button only for the project without a repo', async () => {
    const { view } = await renderAstro(ProjectsSection, '/')
    const button = view.getByRole('button', { name: '程式碼' })
    expect(button).toBeDisabled()
    expect(view.getAllByRole('link', { name: '程式碼' })).toHaveLength(2)
  })

  it('opens demos in a new tab', async () => {
    const { view } = await renderAstro(ProjectsSection, '/en/')
    const demos = view.getAllByRole('link', { name: 'Live Demo' })
    expect(demos).toHaveLength(3)
    for (const demo of demos) {
      expect(demo).toHaveAttribute('target', '_blank')
      expect(demo).toHaveAttribute('rel', 'noopener noreferrer')
    }
  })
})
