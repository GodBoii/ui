import { Dialog as BaseDialog } from '@base-ui/react/dialog'
import {
  cloneElement,
  type MouseEvent,
  type ReactElement,
  useCallback,
  useRef,
  useState,
} from 'react'

import { triggerElement } from '../../../internal/helpers/trigger-element.js'
import { withConsumerClick } from '../../../internal/helpers/with-consumer-click.js'
import { dialogContext, useDialogContext } from '../context.js'
import type { DialogProps, DialogTriggerProps } from '../types.js'

export function DialogRoot({
  open,
  defaultOpen = false,
  onOpenChange,
  children,
}: DialogProps): ReactElement {
  const closeOnBackdropClickRef = useRef(true)
  const triggerRef = useRef<HTMLElement | null>(null)
  const triggersRef = useRef<HTMLElement[]>([])
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen)
  const resolvedOpen = open ?? uncontrolledOpen

  const addTrigger = useCallback((node: HTMLElement) => {
    triggersRef.current = [...triggersRef.current.filter((item) => item !== node), node]
    triggerRef.current = node
  }, [])

  const removeTrigger = useCallback((node: HTMLElement) => {
    triggersRef.current = triggersRef.current.filter((item) => item !== node)

    if (triggerRef.current === node) {
      triggerRef.current = triggersRef.current.at(-1) ?? null
    }
  }, [])

  const handleOpenChange = (
    nextOpen: boolean,
    eventDetails: BaseDialog.Root.ChangeEventDetails,
  ) => {
    if (!nextOpen && eventDetails.reason === 'outside-press' && !closeOnBackdropClickRef.current) {
      eventDetails.cancel()

      return
    }

    if (open === undefined) {
      setUncontrolledOpen(nextOpen)
    }

    onOpenChange?.(nextOpen)
  }

  return (
    <dialogContext.Provider
      value={{ addTrigger, closeOnBackdropClickRef, open: resolvedOpen, removeTrigger, triggerRef }}
    >
      <BaseDialog.Root open={resolvedOpen} onOpenChange={handleOpenChange}>
        {children}
      </BaseDialog.Root>
    </dialogContext.Provider>
  )
}

export function DialogTrigger(props: DialogTriggerProps): ReactElement {
  const { addTrigger, removeTrigger, triggerRef } = useDialogContext('Dialog.Trigger')
  const triggerNodeRef = useRef<HTMLElement | null>(null)

  const setTriggerNode = useCallback(
    (node: HTMLElement | null) => {
      const previous = triggerNodeRef.current
      triggerNodeRef.current = node

      if (previous) {
        removeTrigger(previous)
      }

      if (node) {
        addTrigger(node)
      }
    },
    [addTrigger, removeTrigger],
  )

  const trigger = triggerElement(props)

  return (
    <BaseDialog.Trigger
      ref={setTriggerNode}
      render={cloneElement(trigger, {
        onClick: withConsumerClick((event: MouseEvent<HTMLButtonElement>) => {
          triggerRef.current = event.currentTarget
          trigger.props.onClick?.(event)
        }),
      })}
    />
  )
}
