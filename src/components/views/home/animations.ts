import { animate, hover, inView, press } from 'motion'

import type { AnimationOptions, DOMKeyframesDefinition } from 'motion'

interface Entrance {
  keyframes: DOMKeyframesDefinition
  options: AnimationOptions
}

const spring: AnimationOptions = { type: 'spring', stiffness: 260, damping: 20 }

const entrances: Record<string, Entrance> = {
  'fade': {
    keyframes: { opacity: [0, 1] },
    options: { duration: 0.3 },
  },
  'fade-up': {
    keyframes: { opacity: [0, 1], y: [20, 0] },
    options: { duration: 0.5, ease: 'easeOut' },
  },
  'rise': {
    keyframes: { opacity: [0, 1], y: [100, 0] },
    options: { type: 'spring', stiffness: 100, damping: 20 },
  },
  // Starts above the screen, so it does not need to fade.
  'drop': {
    keyframes: { opacity: [1, 1], y: ['-120%', '0%'] },
    options: { duration: 0.5 },
  },
}

function getDelay(element: Element): number {
  return Number((element as HTMLElement).dataset.delay ?? 0)
}

export function initAnimations(): void {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return

  for (const [name, { keyframes, options }] of Object.entries(entrances)) {
    document.querySelectorAll(`[data-enter="${name}"]`).forEach((element) => {
      animate(element, keyframes, { ...options, delay: getDelay(element) })
    })
  }

  inView(
    '[data-reveal]',
    (element) => {
      animate(
        element,
        { opacity: [0, 1], y: [32, 0] },
        { duration: 0.45, delay: getDelay(element) },
      )
    },
    { amount: 0.2 },
  )

  hover('[data-wiggle]', (element) => {
    animate(
      element,
      { scale: 1.1, rotate: [0, -10, 10, -10, 0] },
      { duration: 0.4 },
    )
    return () => animate(element, { scale: 1, rotate: 0 }, spring)
  })

  press('[data-press]', (element) => {
    animate(element, { scale: 0.95 })
    return () => animate(element, { scale: 1 }, spring)
  })
}
