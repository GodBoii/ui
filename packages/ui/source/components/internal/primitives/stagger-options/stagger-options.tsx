import { type ReactElement, useEffect, useLayoutEffect, useRef } from 'react'

import { durationEnter, easingSpring } from '../../../../styles/motion.js'

const rows = '[role="option"], [role^="menuitem"], [role="separator"], .m4x-option-group__label'
const duration = durationEnter * 1000
const step = 30
const easing = `cubic-bezier(${easingSpring.join(',')})`
const shift = 6
/** Past this many rows the steps shorten, so a long list does not keep arriving. */
const calm = 10

function stagger(popup: HTMLElement): () => void {
  // Not every DOM, such as jsdom, implements these.
  if (
    typeof popup.animate !== 'function' ||
    (typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  ) {
    return () => undefined
  }

  const found = Array.from(popup.querySelectorAll<HTMLElement>(rows))
  const wait = found.length > calm ? step * Math.sqrt(calm / found.length) : step
  const from = getComputedStyle(popup).direction === 'rtl' ? -shift : shift
  // Rows set aside widen their list, which must not scroll or show a scrollbar sideways for it.
  const lists = [popup, ...popup.querySelectorAll<HTMLElement>('.m4x-option-list')]
  const hold = (event: Event): void => {
    if (event.target instanceof HTMLElement) {
      event.target.scrollLeft = 0
    }
  }

  for (const list of lists) {
    list.style.overflowX = 'hidden'
  }

  popup.addEventListener('scroll', hold, true)

  const animations = found.map((row, index) =>
    // No opacity at the end: each row lands on its own, such as a disabled one's.
    row.animate(
      [
        {
          opacity: 0,
          filter: 'blur(var(--m4x-blur-subtle))',
          translate: `${String(from)}px 0`,
        },
        { filter: 'blur(0)', translate: '0 0' },
      ],
      { duration, easing, delay: index * wait, fill: 'backwards' },
    ),
  )

  const release = (): void => {
    popup.removeEventListener('scroll', hold, true)

    for (const list of lists) {
      list.style.overflowX = ''
    }
  }

  const timeout = window.setTimeout(release, duration + found.length * wait)

  return () => {
    window.clearTimeout(timeout)
    release()

    for (const animation of animations) {
      animation.cancel()
    }
  }
}

/** Props for {@link StaggerOptions}. */
export interface StaggerOptionsProps {
  /** Whether the rows enter with the stagger. Defaults to `true`. */
  enabled?: boolean | undefined
}

/** Brings the rows of the popup it sits in one after another, each time that popup opens. The popup is the closest `.m4x-floating-surface` above it. */
export function StaggerOptions({ enabled = true }: StaggerOptionsProps = {}): ReactElement {
  const marker = useRef<HTMLSpanElement>(null)
  const enabledRef = useRef(enabled)
  const stopRef = useRef<(() => void) | null>(null)
  enabledRef.current = enabled

  useLayoutEffect(() => {
    if (enabled) {
      return undefined
    }

    stopRef.current?.()
    stopRef.current = null

    return undefined
  }, [enabled])

  useEffect(() => {
    // The marker may sit in a wrapper inside the popup, as in the menubar, so look up to the surface.
    const popup = marker.current?.closest<HTMLElement>('.m4x-floating-surface')

    if (!popup) {
      return undefined
    }

    let open = false

    const check = (): void => {
      const now = popup.hasAttribute('data-open')

      if (now && !open && enabledRef.current) {
        stopRef.current?.()
        stopRef.current = stagger(popup)
      }

      open = now
    }

    const observer = new MutationObserver(check)

    observer.observe(popup, { attributeFilter: ['data-open'] })
    check()

    return () => {
      observer.disconnect()
      stopRef.current?.()
      stopRef.current = null
    }
  }, [])

  return <span ref={marker} hidden />
}
