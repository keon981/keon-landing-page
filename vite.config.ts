/// <reference types="vitest/config" />
import { getViteConfig } from 'astro/config'

// Only used by `vp test`; Astro itself is configured in astro.config.mjs.
export default getViteConfig({
  test: {
    include: ['src/__tests__/unit/**/*.test.ts'],
    setupFiles: './src/__tests__/setup.ts',
  },
})
