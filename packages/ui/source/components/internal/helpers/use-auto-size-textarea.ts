import { animate, type AnimationPlaybackControls, useReducedMotion } from 'motion/react'
import {
  type ForwardedRef,
  type RefCallback,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'

import { springResize } from '../../../styles/motion.js'

interface AutoSizeTextareaOptions {
  /** The current value, so programmatic changes measure again. */
  value?: unknown
}

function assignRef(ref: ForwardedRef<HTMLTextAreaElement>, node: HTMLTextAreaElement | null) {
  if (typeof ref === 'function') {
    ref(node)
  } else if (ref) {
    ref.current = node
  }
}

function maxBlockSize(element: HTMLTextAreaElement): number {
  const style = getComputedStyle(element)
  const value = style.maxBlockSize || style.maxHeight
  const limit = Number.parseFloat(value)

  return Number.isFinite(limit) ? limit : Number.POSITIVE_INFINITY
}

/**
 * Grows and shrinks a textarea smoothly as its lines change, with a ref that still reaches the
 * native field. The browser measures the content; Motion animates the height between lines.
 */
export function useAutoSizeTextarea(
  forwardedRef: ForwardedRef<HTMLTextAreaElement>,
  { value }: AutoSizeTextareaOptions = {},
): RefCallback<HTMLTextAreaElement> {
  const nodeRef = useRef<HTMLTextAreaElement | null>(null)
  const controlsRef = useRef<AnimationPlaybackControls | null>(null)
  const lastHeightRef = useRef<number | null>(null)
  const lastWidthRef = useRef<number | null>(null)
  const forwardedRefCurrent = useRef(forwardedRef)
  const previousRef = useRef(forwardedRef)
  const reduceMotion = useReducedMotion() ?? false
  const [node, setNode] = useState<HTMLTextAreaElement | null>(null)

  forwardedRefCurrent.current = forwardedRef

  const stop = useCallback(() => {
    controlsRef.current?.stop()
    controlsRef.current = null
  }, [])

  const resize = useCallback(
    (animateChange: boolean) => {
      const element = nodeRef.current

      if (!element) {
        return
      }

      const width = element.offsetWidth
      if (width === 0) {
        return
      }

      const style = element.style
      const currentHeight = element.getBoundingClientRect().height
      const previousHeight = style.height
      style.height = 'auto'
      const border = element.offsetHeight - element.clientHeight
      const natural = element.scrollHeight + border
      const target = Math.min(natural, maxBlockSize(element))
      style.height = previousHeight
      lastWidthRef.current = width

      if (!Number.isFinite(target) || target <= 0) {
        return
      }

      const first = lastHeightRef.current === null
      const unchanged =
        lastHeightRef.current !== null && Math.abs(target - lastHeightRef.current) < 0.5
      lastHeightRef.current = target

      if (unchanged && controlsRef.current) {
        return
      }

      if (first || !animateChange || reduceMotion || Math.abs(target - currentHeight) < 0.5) {
        stop()
        style.height = `${String(target)}px`

        return
      }

      stop()
      style.height = `${String(currentHeight)}px`
      controlsRef.current = animate(currentHeight, target, {
        ...springResize,
        onUpdate: (latest) => {
          style.height = `${String(latest)}px`
        },
        onComplete: () => {
          style.height = `${String(target)}px`
          controlsRef.current = null
        },
      })
    },
    [reduceMotion, stop],
  )

  const setRef = useCallback<RefCallback<HTMLTextAreaElement>>((element) => {
    nodeRef.current = element
    assignRef(forwardedRefCurrent.current, element)
    setNode(element)
  }, [])

  useLayoutEffect(() => {
    if (previousRef.current === forwardedRef) {
      return
    }

    assignRef(previousRef.current, null)
    assignRef(forwardedRef, nodeRef.current)
    previousRef.current = forwardedRef
  }, [forwardedRef])

  useLayoutEffect(() => {
    if (!node) {
      return
    }

    resize(true)
  }, [node, resize, value])

  useEffect(() => {
    if (!node) {
      return undefined
    }

    const handleInput = () => {
      resize(true)
    }

    node.addEventListener('input', handleInput)
    const observer =
      typeof ResizeObserver === 'function'
        ? new ResizeObserver(() => {
            const width = node.offsetWidth

            if (
              width === 0 ||
              (lastWidthRef.current !== null && Math.abs(width - lastWidthRef.current) < 0.5)
            ) {
              return
            }

            resize(true)
          })
        : null
    observer?.observe(node)

    return () => {
      node.removeEventListener('input', handleInput)
      observer?.disconnect()
    }
  }, [node, resize])

  useEffect(() => {
    return () => {
      stop()
    }
  }, [stop])

  return setRef
}
