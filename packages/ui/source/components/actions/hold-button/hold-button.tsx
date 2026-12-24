'use client'

import type { MotionStyle } from 'motion/react'
import {
  type FocusEvent,
  forwardRef,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react'

import { classNames } from '../../internal/helpers/class-names.js'
import { type CssCustomProperties } from '../../internal/helpers/css-custom-properties.js'
import { Button } from '../button/button.js'

import type { HoldButtonProps } from './types.js'

import './hold-button.css'

export type { HoldButtonProps, HoldButtonSize } from './types.js'

function isActivationKey(key: string): boolean {
  return key === ' ' || key === 'Enter'
}

/**
 * A button that confirms after it is held for `duration`. Releasing early, pressing Escape, or
 * leaving the button cancels the hold and returns it to rest.
 */
export const HoldButton = forwardRef<HTMLButtonElement, HoldButtonProps>(function HoldButton(
  {
    children,
    className,
    disabled = false,
    duration = 800,
    onBlur,
    onClick,
    onConfirm,
    onContextMenu,
    onKeyDown,
    onKeyUp,
    onPointerCancel,
    onPointerDown,
    onPointerLeave,
    onPointerMove,
    onPointerUp,
    size = 'medium',
    style,
    variant = 'primary',
    ...props
  },
  ref,
) {
  const [holding, setHolding] = useState(false)
  const holdingRef = useRef(false)
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const suppressClickRef = useRef(false)
  const onConfirmRef = useRef(onConfirm)

  onConfirmRef.current = onConfirm

  const cancelHold = useCallback(() => {
    clearTimeout(timerRef.current)
    timerRef.current = undefined

    if (!holdingRef.current) {
      return
    }

    holdingRef.current = false
    setHolding(false)
  }, [])

  const complete = useCallback(() => {
    timerRef.current = undefined
    holdingRef.current = false
    suppressClickRef.current = true
    setHolding(false)
    onConfirmRef.current?.()
  }, [])

  const startHold = useCallback(() => {
    if (disabled || holdingRef.current) {
      return
    }

    clearTimeout(timerRef.current)
    suppressClickRef.current = false
    holdingRef.current = true
    setHolding(true)
    timerRef.current = setTimeout(() => {
      complete()
    }, duration)
  }, [complete, disabled, duration])

  useEffect(
    () => () => {
      clearTimeout(timerRef.current)
    },
    [],
  )

  useEffect(() => {
    if (disabled) {
      cancelHold()
    }
  }, [cancelHold, disabled])

  useEffect(() => {
    if (!holding) {
      return undefined
    }

    function handleEscape(event: globalThis.KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault()
        cancelHold()
      }
    }

    function handleWindowBlur() {
      cancelHold()
    }

    window.addEventListener('keydown', handleEscape)
    window.addEventListener('blur', handleWindowBlur)

    return () => {
      window.removeEventListener('keydown', handleEscape)
      window.removeEventListener('blur', handleWindowBlur)
    }
  }, [cancelHold, holding])

  function handlePointerDown(event: PointerEvent<HTMLButtonElement>) {
    onPointerDown?.(event)

    if (event.defaultPrevented || event.button !== 0) {
      return
    }

    startHold()
  }

  function handlePointerUp(event: PointerEvent<HTMLButtonElement>) {
    onPointerUp?.(event)

    if (holdingRef.current) {
      suppressClickRef.current = true
      cancelHold()
    }
  }

  function handlePointerCancel(event: PointerEvent<HTMLButtonElement>) {
    onPointerCancel?.(event)
    cancelHold()
  }

  function handlePointerLeave(event: PointerEvent<HTMLButtonElement>) {
    onPointerLeave?.(event)
    cancelHold()
  }

  function handlePointerMove(event: PointerEvent<HTMLButtonElement>) {
    onPointerMove?.(event)

    if (!holdingRef.current) {
      return
    }

    const rect = event.currentTarget.getBoundingClientRect()

    if (rect.width === 0 && rect.height === 0) {
      return
    }

    if (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    ) {
      cancelHold()
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    onKeyDown?.(event)

    if (event.defaultPrevented) {
      return
    }

    if (event.key === 'Escape') {
      cancelHold()
      return
    }

    if (!isActivationKey(event.key)) {
      return
    }

    event.preventDefault()

    if (event.repeat) {
      return
    }

    startHold()
  }

  function handleKeyUp(event: KeyboardEvent<HTMLButtonElement>) {
    onKeyUp?.(event)

    if (!isActivationKey(event.key)) {
      return
    }

    event.preventDefault()

    if (holdingRef.current) {
      suppressClickRef.current = true
      cancelHold()
    }
  }

  function handleBlur(event: FocusEvent<HTMLButtonElement>) {
    onBlur?.(event)
    cancelHold()
  }

  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    if (suppressClickRef.current) {
      suppressClickRef.current = false
      event.preventDefault()
      event.stopPropagation()
      return
    }

    onClick?.(event)

    // Assistive technology activates a button with a click that has no pointer detail.
    if (!event.defaultPrevented && event.detail === 0) {
      onConfirmRef.current?.()
    }
  }

  function handleContextMenu(event: MouseEvent<HTMLButtonElement>) {
    if (holdingRef.current) {
      suppressClickRef.current = true
      cancelHold()
      event.preventDefault()
    }

    onContextMenu?.(event)
  }

  const rootStyle: MotionStyle & CssCustomProperties = {
    ...style,
    '--_duration': `${String(duration)}ms`,
  }

  return (
    <Button
      {...props}
      ref={ref}
      className={classNames('m4x-hold-button', className)}
      data-holding={holding ? '' : undefined}
      disabled={disabled}
      size={size}
      style={rootStyle}
      variant={variant}
      onBlur={handleBlur}
      onClick={handleClick}
      onContextMenu={handleContextMenu}
      onKeyDown={handleKeyDown}
      onKeyUp={handleKeyUp}
      onPointerCancel={handlePointerCancel}
      onPointerDown={handlePointerDown}
      onPointerLeave={handlePointerLeave}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
    >
      <span aria-hidden="true" className="m4x-hold-button__progress" />
      {children}
    </Button>
  )
})
