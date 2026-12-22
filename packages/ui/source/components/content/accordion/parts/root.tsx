import { type KeyboardEvent, type ReactElement, useRef, useState } from 'react'

import { accordionContext } from '../context.js'
import { toExpandedValues } from '../helpers/state.js'
import type { AccordionProps } from '../types.js'

export function AccordionRoot(props: AccordionProps): ReactElement {
  const { children, className, disabled = false } = props
  const rootRef = useRef<HTMLDivElement>(null)
  const [ownValues, setOwnValues] = useState(() => toExpandedValues(props.defaultValue))
  const values = props.value === undefined ? ownValues : toExpandedValues(props.value)
  const classes = ['m4x-accordion', className].filter(Boolean).join(' ')

  const toggle = (value: string, open: boolean): void => {
    if (disabled) {
      return
    }

    let next: string[]

    if (props.type === 'single') {
      next = open ? [value] : []
    } else if (open) {
      next = values.includes(value) ? [...values] : [...values, value]
    } else {
      next = values.filter((current) => current !== value)
    }

    if (props.value === undefined) {
      setOwnValues(next)
    }

    if (props.type === 'single') {
      props.onValueChange?.(next[0] ?? null)
    } else {
      props.onValueChange?.(next)
    }
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const root = rootRef.current

    if (!root) {
      return
    }

    const triggers = Array.from(
      root.querySelectorAll<HTMLButtonElement>('[data-accordion-trigger]:not(:disabled)'),
    ).filter((trigger) => trigger.closest('.m4x-accordion') === root)
    const currentIndex = triggers.findIndex((trigger) => trigger === event.target)

    if (currentIndex === -1) {
      return
    }

    let targetIndex: number

    switch (event.key) {
      case 'ArrowDown':
        targetIndex = (currentIndex + 1) % triggers.length
        break
      case 'ArrowUp':
        targetIndex = (currentIndex - 1 + triggers.length) % triggers.length
        break
      case 'Home':
        targetIndex = 0
        break
      case 'End':
        targetIndex = triggers.length - 1
        break
      default:
        return
    }

    event.preventDefault()
    triggers[targetIndex]?.focus()
  }

  return (
    <accordionContext.Provider value={{ disabled, toggle, values }}>
      <div
        ref={rootRef}
        className={classes}
        data-disabled={disabled || undefined}
        onKeyDown={handleKeyDown}
      >
        {children}
      </div>
    </accordionContext.Provider>
  )
}
