export function initNavbar(header: HTMLElement): void {
  const bar = header.querySelector<HTMLElement>('[data-navbar-bar]')
  const burger = header.querySelector<HTMLElement>('[data-navbar-burger]')
  const menu = header.querySelector<HTMLElement>('[data-navbar-menu]')
  if (!bar || !burger || !menu) return

  let lastY = 0

  const setOpen = (isOpen: boolean) => {
    menu.hidden = !isOpen
    burger.setAttribute('aria-expanded', String(isOpen))
  }

  burger.addEventListener('click', () => setOpen(menu.hasAttribute('hidden')))

  menu.addEventListener('click', (e) => {
    if ((e.target as Element).closest('a')) setOpen(false)
  })

  document.addEventListener('mousedown', (e) => {
    const target = e.target as Node
    if (!menu.contains(target) && !burger.contains(target)) setOpen(false)
  })

  window.addEventListener('scroll', () => {
    setOpen(false)
    const y = window.scrollY
    bar.toggleAttribute('data-hidden', y >= lastY && y > 100)
    lastY = y
  })
}
