'use client'

import {
  type PointerEvent as ReactPointerEvent,
  useCallback,
  useEffect,
  useMemo,
  useRef,
} from 'react'

import type { PointerDragController, PointerDragHandlers } from './types.js'

/**
 * Pointer drag sensor shared by draggable components. It waits for the pointer to travel past the
 * threshold, listens on the window until the gesture ends, cancels with Escape, and suppresses the
 * click that follows a drag.
 */
export function usePointerDrag(): PointerDragController {
  const cleanupRef = useRef<(() => void) | undefined>(undefined)
  const cancelActiveRef = useRef<(() => void) | undefined>(undefined)
  const suppressClickRef = useRef(false)
  const suppressTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  useEffect(
    () => () => {
      cleanupRef.current?.()
      clearTimeout(suppressTimerRef.current)
    },
    [],
  )

  const start = useCallback(
    <TContext>(event: ReactPointerEvent<Element>, handlers: PointerDragHandlers<TContext>) => {
      cleanupRef.current?.()
      clearTimeout(suppressTimerRef.current)
      suppressClickRef.current = false

      const startX = event.clientX
      const startY = event.clientY
      const threshold = handlers.threshold ?? 5
      let active = false

      function cleanup(): void {
        window.removeEventListener('pointermove', handleMove)
        window.removeEventListener('pointerup', handleUp)
        window.removeEventListener('pointercancel', handleCancelEvent)
        window.removeEventListener('keydown', handleKey)
        cleanupRef.current = undefined
        cancelActiveRef.current = undefined
      }

      function resetClickSuppression(): void {
        clearTimeout(suppressTimerRef.current)
        suppressTimerRef.current = setTimeout(() => {
          suppressClickRef.current = false
          suppressTimerRef.current = undefined
        }, 0)
      }

      function handleMove(pointerEvent: PointerEvent): void {
        if (!active) {
          if (
            Math.hypot(pointerEvent.clientX - startX, pointerEvent.clientY - startY) < threshold
          ) {
            return
          }

          active = true
          suppressClickRef.current = true
          handlers.onActivate?.(handlers.context, pointerEvent)
        }

        pointerEvent.preventDefault()
        handlers.onMove(handlers.context, pointerEvent)
      }

      function handleUp(pointerEvent: PointerEvent): void {
        cleanup()

        if (!active) {
          return
        }

        resetClickSuppression()
        handlers.onDrop?.(handlers.context, pointerEvent)
      }

      function cancel(pointerEvent?: PointerEvent): void {
        cleanup()

        if (!active) {
          return
        }

        active = false
        resetClickSuppression()
        handlers.onCancel?.(handlers.context, pointerEvent)
      }

      function handleCancelEvent(pointerEvent: PointerEvent): void {
        cancel(pointerEvent)
      }

      function handleKey(keyboardEvent: KeyboardEvent): void {
        if (keyboardEvent.key !== 'Escape' || !active) {
          return
        }

        keyboardEvent.preventDefault()
        cancel()
      }

      cleanupRef.current = cleanup
      cancelActiveRef.current = cancel
      window.addEventListener('pointermove', handleMove, { passive: false })
      window.addEventListener('pointerup', handleUp)
      window.addEventListener('pointercancel', handleCancelEvent)
      window.addEventListener('keydown', handleKey)
    },
    [],
  )

  const cancel = useCallback(() => {
    cancelActiveRef.current?.()
  }, [])

  const consumeClickSuppression = useCallback(() => {
    if (!suppressClickRef.current) {
      return false
    }

    suppressClickRef.current = false
    return true
  }, [])

  return useMemo(
    () => ({ start, cancel, consumeClickSuppression }),
    [start, cancel, consumeClickSuppression],
  )
}
