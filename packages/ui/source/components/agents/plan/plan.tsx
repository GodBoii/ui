import { forwardRef, type ReactNode } from 'react'

import { ListChecks } from '../../../icons/index.js'
import { Collapsible, type CollapsibleProps } from '../../content/collapsible/collapsible.js'
import { Meter } from '../../feedback/meter/meter.js'
import { classNames } from '../../internal/helpers/class-names.js'
import { omitUndefined } from '../../internal/helpers/omit-undefined.js'
import { useMessages } from '../../internal/i18n/messages.js'

import { messages } from './messages.js'

import './plan.css'

/** Props for {@link Plan}, in addition to native `div` attributes. */
export type PlanProps = Omit<CollapsibleProps, 'children' | 'disabled' | 'title'> & {
  /** What the plan is for, in a sentence. */
  title: ReactNode
  /** More about the plan, or what it will change. */
  description?: ReactNode | undefined
  /** How many steps are done. Shown with `total` as a count and a bar. */
  completed?: number | undefined
  /** How many steps there are. */
  total?: number | undefined
  /**
   * Whether the steps are shown at first.
   * @default `true`
   */
  defaultOpen?: boolean | undefined
  /** The steps of the plan, such as a `Steps`. */
  children?: ReactNode | undefined
}

/**
 * What an assistant intends to do, as a title, a short description, how far it has got, and the
 * steps, which people can fold away.
 */
export const Plan = forwardRef<HTMLDivElement, PlanProps>(function Plan(
  { children, className, completed, defaultOpen = true, description, title, total, ...props },
  ref,
) {
  const text = useMessages(messages)
  const counted = completed !== undefined && total !== undefined && total > 0

  return (
    <Collapsible
      {...omitUndefined(props)}
      ref={ref}
      className={classNames('m4x-plan', className)}
      defaultOpen={defaultOpen}
    >
      <Collapsible.Trigger className="m4x-plan__trigger">
        <ListChecks aria-hidden="true" className="m4x-plan__icon" />
        <span className="m4x-plan__text">
          <span className="m4x-plan__title">{title}</span>
          {description !== undefined && (
            <span className="m4x-plan__description">{description}</span>
          )}
        </span>
        {counted && <span className="m4x-plan__count">{text.count(completed, total)}</span>}
        <span aria-hidden="true" className="m4x-plan__chevron" />
      </Collapsible.Trigger>
      {counted && (
        <Meter
          aria-label={text.progress}
          className="m4x-plan__meter"
          max={total}
          size="small"
          value={completed}
        />
      )}
      <Collapsible.Content className="m4x-plan__content">{children}</Collapsible.Content>
    </Collapsible>
  )
})
