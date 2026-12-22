import { type ReactElement, useId } from 'react'

import { ChevronDown } from '../../../../icons/index.js'
import { Collapsible } from '../../collapsible/collapsible.js'
import { useAccordionContext } from '../context.js'
import type { AccordionItemProps } from '../types.js'

import '../../../internal/styles/disclosure.css'

export function AccordionItem({
  children,
  className,
  disabled = false,
  title,
  value,
}: AccordionItemProps): ReactElement {
  const context = useAccordionContext('Accordion.Item')
  const triggerId = useId()
  const open = context.values.includes(value)
  const classes = ['m4x-accordion__item', className].filter(Boolean).join(' ')

  return (
    <Collapsible
      className={classes}
      disabled={disabled || context.disabled}
      open={open}
      onOpenChange={(nextOpen) => {
        context.toggle(value, nextOpen)
      }}
    >
      <h3 className="m4x-accordion__heading">
        <Collapsible.Trigger
          id={triggerId}
          className="m4x-accordion__trigger"
          data-accordion-trigger
        >
          <span className="m4x-accordion__title">{title}</span>
          <ChevronDown className="m4x-accordion__chevron" aria-hidden="true" />
        </Collapsible.Trigger>
      </h3>
      <Collapsible.Content
        className="m4x-accordion__content"
        panelClassName="m4x-accordion__panel"
        panelProps={{ 'aria-labelledby': triggerId, role: 'group' }}
      >
        <div className="m4x-accordion__content-inner">{children}</div>
      </Collapsible.Content>
    </Collapsible>
  )
}
