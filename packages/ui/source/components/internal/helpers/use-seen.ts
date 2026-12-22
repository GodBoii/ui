import { type RefObject, useEffect, useState } from 'react'

/** Whether the element has been on screen. An effect further down a page waits to be seen. */
export function useSeen(ref: RefObject<Element | null>): boolean {
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    if (seen) {
      return undefined
    }

    const node = ref.current

    if (!node || typeof IntersectionObserver !== 'function') {
      setSeen(true)
      return undefined
    }

    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        observer.disconnect()
        setSeen(true)
      }
    })

    observer.observe(node)

    return () => {
      observer.disconnect()
    }
  }, [ref, seen])

  return seen
}
