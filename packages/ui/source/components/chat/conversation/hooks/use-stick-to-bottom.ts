import { useReducedMotion } from 'motion/react'
import { useCallback, useEffect, useRef, useState } from 'react'

const threshold = 8

export interface StickToBottom {
  atBottom: boolean
  contentRef: (element: HTMLDivElement | null) => void
  viewportRef: (element: HTMLDivElement | null) => void
  scrollToBottom: () => void
}

/**
 * Keeps a scrolling box at its end while its content grows, until someone scrolls up. Scrolling
 * back to the end, or `scrollToBottom`, follows the content again.
 */
export function useStickToBottom(
  smooth: boolean,
  onAtBottomChange: ((atBottom: boolean) => void) | undefined,
): StickToBottom {
  const reduceMotion = useReducedMotion()
  const [viewport, viewportRef] = useState<HTMLDivElement | null>(null)
  const [content, contentRef] = useState<HTMLDivElement | null>(null)
  const [atBottom, setAtBottom] = useState(true)
  const stuck = useRef(true)
  const previousTop = useRef(0)
  const listener = useRef(onAtBottomChange)

  useEffect(() => {
    listener.current = onAtBottomChange
  })

  useEffect(() => {
    listener.current?.(atBottom)
  }, [atBottom])

  useEffect(() => {
    if (!viewport || !content) {
      return undefined
    }

    const distance = (): number =>
      viewport.scrollHeight - viewport.scrollTop - viewport.clientHeight

    const onScroll = (): void => {
      const top = viewport.scrollTop
      const away = distance() > threshold

      // Content that grows moves nothing by itself, so only an upward move lets go of the end.
      if (away && top < previousTop.current) {
        stuck.current = false
      } else if (!away) {
        stuck.current = true
      }

      previousTop.current = top
      setAtBottom(!away)
    }

    const follow = (): void => {
      if (stuck.current) {
        viewport.scrollTop = viewport.scrollHeight
        previousTop.current = viewport.scrollTop
      }

      setAtBottom(distance() <= threshold)
    }

    viewport.addEventListener('scroll', onScroll, { passive: true })

    const observer = new ResizeObserver(follow)

    observer.observe(content)
    observer.observe(viewport)
    follow()

    return () => {
      viewport.removeEventListener('scroll', onScroll)
      observer.disconnect()
    }
  }, [content, viewport])

  const scrollToBottom = useCallback(() => {
    if (!viewport) {
      return
    }

    stuck.current = true

    if (smooth && !reduceMotion) {
      viewport.scrollTo({ top: viewport.scrollHeight, behavior: 'smooth' })
    } else {
      viewport.scrollTop = viewport.scrollHeight
    }
  }, [reduceMotion, smooth, viewport])

  return { atBottom, contentRef, scrollToBottom, viewportRef }
}
