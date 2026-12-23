const KEY_DELAY = 60
const HOLD_DELAY = 1800

function wait(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms))
}

async function typeText(element: HTMLElement, next: string): Promise<void> {
  let current = element.textContent ?? ''
  while (current !== next) {
    current = next.startsWith(current)
      ? next.slice(0, current.length + 1)
      : current.slice(0, -1)
    element.textContent = current
    await wait(KEY_DELAY)
  }
}

export async function startTyping(
  element: HTMLElement,
  texts: string[],
  startDelay = 0,
): Promise<void> {
  element.textContent = ''
  await wait(startDelay)
  for (let i = 0; ; i++) {
    await typeText(element, texts[i % texts.length])
    await wait(HOLD_DELAY)
  }
}
