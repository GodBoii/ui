import { forwardRef, type HTMLAttributes } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'
import { useMessages } from '../../internal/i18n/messages.js'

import { messages } from './messages.js'

import './typing.css'

/** Props for {@link Typing}, in addition to native `span` attributes. */
export type TypingProps = HTMLAttributes<HTMLSpanElement> & {
  /**
   * Accessible status name when there are no `children`. Defaults to the translated `Typing`;
   * `aria-label` takes precedence.
   */
  label?: string | undefined
}

/**
 * Shows that someone, or an assistant, is writing an answer: three dots that rise in turn. Put
 * it where the answer will appear, inside a message or after the last one. With `children`, the
 * text is shown beside the dots and is announced in place of the default name, as in `Ada is typing`. The dots stop moving
 * for people who ask for reduced motion.
 */
export const Typing = forwardRef<HTMLSpanElement, TypingProps>(function Typing(
  { 'aria-label': ariaLabel, children, className, label, ...props },
  ref,
) {
  const text = useMessages(messages)
  const name = ariaLabel ?? (children === undefined ? (label ?? text.typing) : undefined)

  return (
    <span
      {...props}
      ref={ref}
      aria-label={name}
      className={classNames('m4x-typing', className)}
      role="status"
    >
      <span aria-hidden="true" className="m4x-typing__dots">
        <span className="m4x-typing__dot" />
        <span className="m4x-typing__dot" />
        <span className="m4x-typing__dot" />
      </span>
      {children}
    </span>
  )
})
