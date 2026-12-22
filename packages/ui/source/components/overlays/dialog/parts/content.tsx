import { Dialog as BaseDialog } from '@base-ui/react/dialog'
import { forwardRef, useCallback, useLayoutEffect, useRef } from 'react'

import { X } from '../../../../icons/index.js'
import { Button } from '../../../actions/button/button.js'
import { omitUndefined } from '../../../internal/helpers/omit-undefined.js'
import { readMotion } from '../../../internal/helpers/read-motion.js'
import { useMediaQuery } from '../../../internal/helpers/use-media-query.js'
import { withConsumerClick } from '../../../internal/helpers/with-consumer-click.js'
import { useMessages } from '../../../internal/i18n/messages.js'
import { useDialogContext } from '../context.js'
import { messages } from '../messages.js'
import type { DialogCloseProps, DialogContentProps } from '../types.js'

const morphProperties = [
  '--_morph-x',
  '--_morph-y',
  '--_morph-sx',
  '--_morph-sy',
  '--_morph-radius',
  '--_morph-background',
  '--_morph-border-color',
  '--_morph-shadow',
]

function clearMorph(node: HTMLDivElement): void {
  for (const property of morphProperties) {
    node.style.removeProperty(property)
  }
}

export const DialogContent = forwardRef<HTMLDivElement, DialogContentProps>(function DialogContent(
  {
    size = 'medium',
    showCloseButton = true,
    closeOnBackdropClick = true,
    initialFocus,
    className,
    children,
    ...props
  },
  ref,
) {
  const text = useMessages(messages)

  const { closeOnBackdropClickRef, open, triggerRef } = useDialogContext('Dialog.Content')
  const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
  const popupRef = useRef<HTMLDivElement | null>(null)
  const forwardedRef = useRef(ref)
  const triggerAnimationsRef = useRef<Animation[]>([])
  const triggerOpacityRef = useRef<string | null>(null)
  const previousOpenRef = useRef<boolean | null>(null)
  const pendingOpenMorphRef = useRef<((node: HTMLDivElement) => void) | null>(null)

  const cancelTriggerAnimations = useCallback(() => {
    for (const animation of triggerAnimationsRef.current) {
      animation.cancel()
    }

    triggerAnimationsRef.current = []
  }, [])

  useLayoutEffect(() => {
    const previous = forwardedRef.current
    if (previous === ref) {
      return
    }

    const node = popupRef.current
    if (typeof previous === 'function') {
      previous(null)
    } else if (previous) {
      previous.current = null
    }

    if (typeof ref === 'function') {
      ref(node)
    } else if (ref) {
      ref.current = node
    }

    forwardedRef.current = ref
  }, [ref])

  const setPopup = useCallback(
    (node: HTMLDivElement | null) => {
      popupRef.current = node

      const current = forwardedRef.current
      if (typeof current === 'function') {
        current(node)
      } else if (current) {
        current.current = node
      }

      if (!node) {
        pendingOpenMorphRef.current = null
        cancelTriggerAnimations()
        triggerOpacityRef.current = null

        return
      }

      const pendingOpenMorph = pendingOpenMorphRef.current
      if (pendingOpenMorph) {
        pendingOpenMorphRef.current = null
        pendingOpenMorph(node)
      }
    },
    [cancelTriggerAnimations],
  )

  useLayoutEffect(() => {
    return () => {
      pendingOpenMorphRef.current = null
      cancelTriggerAnimations()
      triggerOpacityRef.current = null
    }
  }, [cancelTriggerAnimations])

  useLayoutEffect(() => {
    const previousOpen = previousOpenRef.current
    previousOpenRef.current = open

    if (reduceMotion) {
      pendingOpenMorphRef.current = null
      cancelTriggerAnimations()
      triggerOpacityRef.current = null

      return
    }

    const trigger = triggerRef.current

    if (open) {
      if (!trigger) {
        return
      }

      const initial = previousOpen === null
      const runOpenMorph = (node: HTMLDivElement): void => {
        clearMorph(node)

        if (initial && !node.hasAttribute('data-starting-style')) {
          return
        }

        const triggerRect = trigger.getBoundingClientRect()
        const popupRect = node.getBoundingClientRect()
        const popupWidth = node.offsetWidth
        const popupHeight = node.offsetHeight
        if (
          popupWidth === 0 ||
          popupHeight === 0 ||
          triggerRect.width === 0 ||
          triggerRect.height === 0
        ) {
          return
        }

        const triggerStyle = getComputedStyle(trigger)
        const backgroundColor = triggerStyle.backgroundColor
        const borderColor = triggerStyle.borderTopColor
        const boxShadow = triggerStyle.boxShadow
        const startOpacity = triggerStyle.opacity
        const triggerRadius = Math.min(
          Number.parseFloat(triggerStyle.borderTopLeftRadius) || 0,
          triggerRect.width / 2,
          triggerRect.height / 2,
        )

        cancelTriggerAnimations()
        triggerOpacityRef.current = getComputedStyle(trigger).opacity

        const dx = triggerRect.left + triggerRect.width / 2 - (popupRect.left + popupRect.width / 2)
        const dy = triggerRect.top + triggerRect.height / 2 - (popupRect.top + popupRect.height / 2)
        const sx = Math.min(1, Math.max(0.15, triggerRect.width / popupWidth))
        const sy = Math.min(1, Math.max(0.15, triggerRect.height / popupHeight))
        const radius = Math.min(
          triggerRadius / Math.min(sx, sy),
          Math.min(popupWidth, popupHeight) / 2,
        )

        node.style.setProperty('--_morph-x', `${String(dx)}px`)
        node.style.setProperty('--_morph-y', `${String(dy)}px`)
        node.style.setProperty('--_morph-sx', String(sx))
        node.style.setProperty('--_morph-sy', String(sy))
        node.style.setProperty('--_morph-radius', `${String(radius)}px`)
        node.style.setProperty('--_morph-background', backgroundColor)
        node.style.setProperty('--_morph-border-color', borderColor)
        node.style.setProperty('--_morph-shadow', boxShadow)

        if (typeof trigger.animate !== 'function') {
          return
        }

        const { duration, easing } = readMotion(
          trigger,
          '--m4x-duration-enter',
          '--m4x-easing-emphasized-decelerate',
        )
        if (duration <= 0) {
          return
        }

        triggerAnimationsRef.current = [
          trigger.animate([{ opacity: startOpacity }, { opacity: '0' }], {
            duration,
            easing,
            fill: 'forwards',
          }),
        ]
      }

      const node = popupRef.current
      if (node) {
        runOpenMorph(node)
      } else {
        pendingOpenMorphRef.current = runOpenMorph
      }

      return
    }

    pendingOpenMorphRef.current = null

    if (previousOpen !== true) {
      return
    }

    const naturalOpacity = triggerOpacityRef.current
    triggerOpacityRef.current = null

    if (!trigger) {
      const node = popupRef.current
      if (node) {
        clearMorph(node)
      }

      cancelTriggerAnimations()

      return
    }

    if (naturalOpacity === null) {
      return
    }

    const currentOpacity = getComputedStyle(trigger).opacity
    cancelTriggerAnimations()

    if (typeof trigger.animate !== 'function') {
      return
    }

    const { duration, easing } = readMotion(
      trigger,
      '--m4x-duration-exit',
      '--m4x-easing-emphasized-accelerate',
    )
    if (duration <= 0) {
      return
    }

    triggerAnimationsRef.current = [
      trigger.animate([{ opacity: currentOpacity }, { opacity: naturalOpacity }], {
        duration,
        easing,
        fill: 'none',
      }),
    ]
  }, [cancelTriggerAnimations, open, reduceMotion, triggerRef])

  useLayoutEffect(() => {
    closeOnBackdropClickRef.current = closeOnBackdropClick
  }, [closeOnBackdropClick, closeOnBackdropClickRef])

  const classes = ['m4x-dialog', `m4x-dialog--${size}`, className].filter(Boolean).join(' ')

  return (
    <BaseDialog.Portal>
      <BaseDialog.Backdrop className="m4x-dialog__backdrop" />
      <BaseDialog.Popup
        {...props}
        {...omitUndefined({ initialFocus })}
        ref={setPopup}
        className={classes}
      >
        <div className="m4x-dialog__body">
          {children}
          {showCloseButton && (
            <BaseDialog.Close
              render={
                <Button
                  data-icon-hover=""
                  variant="ghost"
                  size="icon"
                  className="m4x-dialog__close-button"
                  aria-label={text.close}
                />
              }
            >
              <X aria-hidden="true" />
            </BaseDialog.Close>
          )}
        </div>
      </BaseDialog.Popup>
    </BaseDialog.Portal>
  )
})

export const DialogClose = forwardRef<HTMLButtonElement, DialogCloseProps>(function DialogClose(
  { onClick, ...props },
  ref,
) {
  useDialogContext('Dialog.Close')

  return (
    <BaseDialog.Close
      ref={ref}
      render={
        <Button variant="outline" {...props} type="button" onClick={withConsumerClick(onClick)} />
      }
    />
  )
})
