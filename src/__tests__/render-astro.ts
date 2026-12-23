import { getContainerRenderer } from '@astrojs/react/container-renderer'
import { within } from '@testing-library/dom'
import { experimental_AstroContainer as AstroContainer } from 'astro/container'
import { loadRenderers } from 'astro:container'
import { JSDOM } from 'jsdom'

import type { AstroComponentFactory } from 'astro/runtime/server/index.js'
import type { ConstructorOptions } from 'jsdom'

const ORIGIN = 'https://example.com'

const container = await AstroContainer.create({
  renderers: await loadRenderers([getContainerRenderer()]),
})

/** Renders an Astro component as it would appear at `path` and loads it into jsdom. */
export async function renderAstro(
  component: AstroComponentFactory,
  path: '/' | '/en/',
  options?: ConstructorOptions,
) {
  const url = ORIGIN + path
  const html = await container.renderToString(component, {
    request: new Request(url),
  })
  const { window } = new JSDOM(html, { url, ...options })
  return {
    window,
    document: window.document,
    view: within(window.document.body),
  }
}
