import { JSDOM } from 'jsdom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vite-plus/test'

import { startTyping } from '@/components/views/home/typing-text'

const HOLD = 1800
const KEY = 60

function createElement(text: string) {
  const { document } = new JSDOM(`<span>${text}</span>`).window
  return document.querySelector('span')!
}

beforeEach(() => {
  vi.useFakeTimers()
})

afterEach(() => {
  vi.useRealTimers()
})

describe('startTyping', () => {
  it('clears the text and waits for the start delay', async () => {
    const element = createElement('ab')
    void startTyping(element, ['ab', 'cd'], 1000)
    expect(element.textContent).toBe('')
    await vi.advanceTimersByTimeAsync(999)
    expect(element.textContent).toBe('')
    await vi.advanceTimersByTimeAsync(1)
    expect(element.textContent).toBe('a')
  })

  it('types the first text and holds it', async () => {
    const element = createElement('ab')
    void startTyping(element, ['ab', 'cd'])
    await vi.advanceTimersByTimeAsync(KEY * 2)
    expect(element.textContent).toBe('ab')
    await vi.advanceTimersByTimeAsync(HOLD - 1)
    expect(element.textContent).toBe('ab')
  })

  it('deletes the old text, then types the next one', async () => {
    const element = createElement('ab')
    void startTyping(element, ['ab', 'cd'])
    await vi.advanceTimersByTimeAsync(KEY * 2 + HOLD)
    expect(element.textContent).toBe('a')
    await vi.advanceTimersByTimeAsync(KEY)
    expect(element.textContent).toBe('')
    await vi.advanceTimersByTimeAsync(KEY * 2)
    expect(element.textContent).toBe('cd')
  })

  it('keeps the shared prefix', async () => {
    const element = createElement('')
    void startTyping(element, ['React dev', 'React'])
    await vi.advanceTimersByTimeAsync(KEY * 9 + HOLD + KEY * 10)
    expect(element.textContent).toBe('React')
  })

  it('loops back to the first text', async () => {
    const element = createElement('')
    void startTyping(element, ['ab', 'cd'])
    await vi.advanceTimersByTimeAsync(KEY * 2 + (HOLD + KEY * 4) * 2)
    expect(element.textContent).toBe('ab')
  })
})
