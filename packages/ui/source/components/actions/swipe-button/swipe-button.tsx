'use client'

import {
  type CSSProperties,
  forwardRef,
  type MouseEvent,
  type PointerEvent,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react'

import { mergeRefs } from '../../../icons/helpers/merge-refs.js'
import { Check, ChevronRight } from '../../../icons/index.js'
import { Spinner } from '../../feedback/spinner/index.js'
import { classNames } from '../../internal/helpers/class-names.js'
import { type CssCustomProperties } from '../../internal/helpers/css-custom-properties.js'
import { prefersRtl, usePointerDrag } from '../../internal/primitives/drag/index.js'

import type { SwipeButtonProps } from './types.js'

import '../../internal/styles/mirrored.css'
import './swipe-button.css'

export type { SwipeButtonProps, SwipeButtonSize, SwipeButtonTone } from './types.js'

/** How far along the track the handle must be when released to confirm. */
const CONFIRM_THRESHOLD = 0.9

/** How long the confirmed state stays before returning to rest. */
const SUCCESS_TIMEOUT = 1600

interface DragContext {
  startX: number
  travel: number
  rtl: boolean
}

function progressOf(delta: number, context: DragContext): number {
  const distance = (delta * (context.rtl ? -1 : 1)) / context.travel
  return Math.min(1, Math.max(0, distance))
}

/**
 * An action that asks for a deliberate drag. The handle travels across the track and confirms
 * when released past the threshold; clicking it or pressing Enter or Space confirms too.
 */
export const SwipeButton = forwardRef<HTMLDivElement, SwipeButtonProps>(function SwipeButton(
  {
    'aria-describedby': ariaDescribedBy,
    'aria-label': ariaLabel,
    children,
    className,
    disabled = false,
    icon,
    loading = false,
    onConfirm,
    size = 'medium',
    style,
    tone = 'normal',
    variant = 'primary',
    ...props
  },
  ref,
) {
  const labelId = useId()
  const trackRef = useRef<HTMLDivElement | null>(null)
  const handleRef = useRef<HTMLButtonElement | null>(null)
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const onConfirmRef = useRef(onConfirm)
  const drag = usePointerDrag()
  const [activated, setActivated] = useState(false)
  const inactive = disabled || loading || activated
  const success = activated && !loading
  const [progress, setProgressState] = useState(loading ? 1 : 0)
  const [dragging, setDragging] = useState(false)
  const progressRef = useRef(progress)
  const loadingRef = useRef(loading)

  progressRef.current = progress
  loadingRef.current = loading
  onConfirmRef.current = onConfirm

  const setProgress = useCallback((next: number) => {
    progressRef.current = next
    setProgressState(next)
  }, [])

  useEffect(() => {
    if (loading) {
      setProgress(1)
    } else {
      setActivated(false)
      setProgress(0)
    }
  }, [loading, setProgress])

  useEffect(() => {
    if (inactive) {
      drag.cancel()
    }
  }, [drag, inactive])

  useEffect(
    () => () => {
      clearTimeout(resetTimerRef.current)
    },
    [],
  )

  const complete = useCallback(() => {
    setDragging(false)
    setProgress(1)
    setActivated(true)
    onConfirmRef.current?.()

    // The confirmed state holds for a moment, or until a loading state takes over.
    clearTimeout(resetTimerRef.current)
    resetTimerRef.current = setTimeout(() => {
      if (!loadingRef.current) {
        setActivated(false)
        setProgress(0)
      }
    }, SUCCESS_TIMEOUT)
  }, [setProgress])

  function handlePointerDown(event: PointerEvent<HTMLButtonElement>) {
    if (inactive || event.button !== 0 || !event.isPrimary) {
      return
    }

    const track = trackRef.current
    const handle = handleRef.current

    if (!track || !handle) {
      return
    }

    const trackRect = track.getBoundingClientRect()
    const handleRect = handle.getBoundingClientRect()
    const rtl = prefersRtl(track)
    const computed = getComputedStyle(track)
    const borderStart =
      Number.parseFloat(rtl ? computed.borderRightWidth : computed.borderLeftWidth) || 0
    const borderEnd =
      Number.parseFloat(rtl ? computed.borderLeftWidth : computed.borderRightWidth) || 0
    const innerStart = rtl ? trackRect.right - borderStart : trackRect.left + borderStart
    const inset = rtl ? innerStart - handleRect.right : handleRect.left - innerStart
    const travel = trackRect.width - borderStart - borderEnd - handleRect.width - inset * 2

    if (travel <= 0) {
      return
    }

    drag.start(event, {
      context: { startX: event.clientX, rtl, travel },
      threshold: 4,
      onActivate: () => {
        setDragging(true)
      },
      onMove: (context, pointerEvent) => {
        setProgress(progressOf(pointerEvent.clientX - context.startX, context))
      },
      onDrop: (context, pointerEvent) => {
        const current = progressOf(pointerEvent.clientX - context.startX, context)

        if (current >= CONFIRM_THRESHOLD) {
          complete()
        } else {
          setDragging(false)
          setProgress(0)
        }
      },
      onCancel: () => {
        setDragging(false)
        setProgress(loadingRef.current ? 1 : 0)
      },
    })
  }

  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    if (drag.consumeClickSuppression() || inactive) {
      event.preventDefault()
      return
    }

    complete()
  }

  const rootStyle: CSSProperties & CssCustomProperties = {
    ...style,
    '--_progress': String(progress),
  }

  let handleContent = icon ?? <ChevronRight aria-hidden="true" className="m4x-mirrored" />

  if (loading) {
    handleContent = <Spinner aria-hidden="true" size="medium" />
  }

  if (success) {
    handleContent = <Check aria-hidden="true" />
  }

  return (
    <div
      {...props}
      ref={mergeRefs(trackRef, ref)}
      data-activated={success ? '' : undefined}
      data-disabled={disabled ? '' : undefined}
      data-dragging={dragging ? '' : undefined}
      data-loading={loading ? '' : undefined}
      data-tone={tone}
      className={classNames(
        'm4x-swipe-button',
        `m4x-swipe-button--${variant}`,
        `m4x-swipe-button--${size}`,
        className,
      )}
      style={rootStyle}
    >
      <span className="m4x-swipe-button__label" id={labelId}>
        {children}
      </span>
      <button
        ref={handleRef}
        type="button"
        className="m4x-swipe-button__handle"
        aria-describedby={ariaDescribedBy}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabel ? undefined : labelId}
        {...(loading ? { 'aria-busy': true } : {})}
        disabled={inactive}
        onClick={handleClick}
        onPointerDown={handlePointerDown}
      >
        {handleContent}
      </button>
    </div>
  )
})
