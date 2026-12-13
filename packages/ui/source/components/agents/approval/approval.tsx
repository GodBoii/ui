import { forwardRef, type HTMLAttributes, type ReactNode, useId } from 'react'

import { Check, ShieldCheck, X } from '../../../icons/index.js'
import { Button } from '../../actions/button/button.js'
import { classNames } from '../../internal/helpers/class-names.js'
import { useMessages } from '../../internal/i18n/messages.js'

import { messages } from './messages.js'

import './approval.css'

/** What was decided: nothing yet, a yes, or a no. */
export type ApprovalState = 'pending' | 'approved' | 'denied'

/** Props for {@link Approval}, in addition to native `div` attributes. */
export type ApprovalProps = Omit<HTMLAttributes<HTMLDivElement>, 'title'> & {
  /** What the assistant wants to do, in a sentence. It names the group. */
  title: ReactNode
  /** Why, or what it will change. */
  description?: ReactNode | undefined
  /**
   * What was decided. While it is `pending`, the buttons are shown. After, they are replaced by the
   * answer, so the request stays in the conversation as a record.
   * @default `'pending'`
   */
  state?: ApprovalState | undefined
  /** Called when someone approves. */
  onApprove?: (() => void) | undefined
  /** Called when someone denies. */
  onDeny?: (() => void) | undefined
  /** Text of the approve button. Defaults to the translated `Approve`. */
  approveLabel?: string | undefined
  /** Text of the deny button. Defaults to the translated `Deny`. */
  denyLabel?: string | undefined
  /** The detail of what will happen, such as a `ToolCall`, a `Diff`, or a command. */
  children?: ReactNode | undefined
}

/**
 * Asks people to allow something before an assistant does it: what it wants, why, and the buttons
 * to answer. Once decided, it shows the answer instead of the buttons.
 */
export const Approval = forwardRef<HTMLDivElement, ApprovalProps>(function Approval(
  {
    approveLabel,
    children,
    className,
    denyLabel,
    description,
    onApprove,
    onDeny,
    state = 'pending',
    title,
    ...props
  },
  ref,
) {
  const text = useMessages(messages)
  const titleId = useId()
  const pending = state === 'pending'

  return (
    <div
      {...props}
      ref={ref}
      aria-labelledby={titleId}
      className={classNames('m4x-approval', className)}
      data-state={state}
      role="group"
    >
      <div className="m4x-approval__header">
        <ShieldCheck aria-hidden="true" className="m4x-approval__icon" />
        <div className="m4x-approval__text">
          <div className="m4x-approval__title" id={titleId}>
            {title}
          </div>
          {description !== undefined && (
            <div className="m4x-approval__description">{description}</div>
          )}
        </div>
      </div>
      {children !== undefined && <div className="m4x-approval__detail">{children}</div>}
      {pending ? (
        <div className="m4x-approval__actions">
          <Button size="small" variant="outline" onClick={onDeny}>
            {denyLabel ?? text.deny}
          </Button>
          <Button size="small" onClick={onApprove}>
            {approveLabel ?? text.approve}
          </Button>
        </div>
      ) : (
        <div className="m4x-approval__result" role="status">
          {state === 'approved' ? <Check aria-hidden="true" /> : <X aria-hidden="true" />}
          {state === 'approved' ? text.approved : text.denied}
        </div>
      )}
    </div>
  )
})
