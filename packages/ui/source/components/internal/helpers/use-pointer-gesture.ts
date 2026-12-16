import { type PointerEvent, useEffect, useRef } from 'react'

interface Gesture {
  update: (x: number, y: number) => void
  finish: (cancelled: boolean) => void
}

export function usePointerGesture(
  start: (event: PointerEvent<HTMLElement>) => Gesture | undefined,
): {
  [
    key in
      'onPointerDown' | 'onPointerMove' | 'onPointerUp' | 'onLostPointerCapture' | 'onPointerCancel'
  ]: (event: PointerEvent<HTMLElement>) => void
} {
  const current = useRef<{
    id: number
    x: number
    y: number
    gesture: Gesture
    active: boolean
    controller: AbortController
  } | null>(null)
  function finish(cancelled: boolean): void {
    const state = current.current
    current.current = null
    state?.controller.abort()
    if (state) state.gesture.finish(cancelled || !state.active)
  }

  useEffect(
    () => () => {
      current.current?.controller.abort()
    },
    [],
  )

  return {
    onPointerDown(event: PointerEvent<HTMLElement>): void {
      if (event.button !== 0 || current.current || event.defaultPrevented) return
      const gesture = start(event)
      if (!gesture) return
      const controller = new AbortController()
      const { signal } = controller
      window.addEventListener(
        'blur',
        () => {
          finish(true)
        },
        { signal },
      )
      window.addEventListener(
        'keydown',
        (key) => {
          if (key.key === 'Escape') {
            key.preventDefault()
            finish(true)
          }
        },
        { signal },
      )
      current.current = {
        controller,
        id: event.pointerId,
        x: event.clientX,
        y: event.clientY,
        gesture,
        active: false,
      }
      if ('setPointerCapture' in event.currentTarget)
        event.currentTarget.setPointerCapture(event.pointerId)
    },
    onPointerMove(event: PointerEvent<HTMLElement>): void {
      const state = current.current
      if (!state || event.pointerId !== state.id) return
      const x = event.clientX - state.x,
        y = event.clientY - state.y
      if (!state.active && Math.hypot(x, y) < 3) return
      state.active = true
      state.gesture.update(x, y)
    },
    onPointerUp(event: PointerEvent<HTMLElement>): void {
      if (event.pointerId === current.current?.id) finish(false)
    },
    onLostPointerCapture(event: PointerEvent<HTMLElement>): void {
      if (event.pointerId === current.current?.id) finish(true)
    },
    onPointerCancel(event: PointerEvent<HTMLElement>): void {
      if (event.pointerId === current.current?.id) finish(true)
    },
  }
}
