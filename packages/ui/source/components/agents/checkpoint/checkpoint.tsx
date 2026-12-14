import { forwardRef, type HTMLAttributes, type ReactNode } from 'react'

import { Bookmark } from '../../../icons/index.js'
import { Button } from '../../actions/button/button.js'
import { classNames } from '../../internal/helpers/class-names.js'
import { useMessages } from '../../internal/i18n/messages.js'

import { messages } from './messages.js'

import './checkpoint.css'

/** Props for {@link Checkpoint}, in addition to native `div` attributes. */
export type CheckpointProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
  /** Names the point. Defaults to the translated `Checkpoint`. */
  children?: ReactNode | undefined
  /** Small text beside the name, such as the time. */
  meta?: ReactNode | undefined
  /** Called when someone asks to go back to this point. Without it, there is no button. */
  onRestore?: (() => void) | undefined
  /** Text of the restore button. Defaults to the translated `Restore`. */
  restoreLabel?: string | undefined
}

/**
 * A mark in a conversation that people can go back to: the state of the work at that moment. It
 * crosses the width of the conversation, like a bookmark in a page.
 */
export const Checkpoint = forwardRef<HTMLDivElement, CheckpointProps>(function Checkpoint(
  { children, className, meta, onRestore, restoreLabel, ...props },
  ref,
) {
  const text = useMessages(messages)

  return (
    <div {...props} ref={ref} className={classNames('m4x-checkpoint', className)} role="group">
      <Bookmark aria-hidden="true" className="m4x-checkpoint__icon" />
      <span className="m4x-checkpoint__label">{children ?? text.checkpoint}</span>
      {meta !== undefined && <span className="m4x-checkpoint__meta">{meta}</span>}
      {onRestore && (
        <Button size="small" variant="ghost" onClick={onRestore}>
          {restoreLabel ?? text.restore}
        </Button>
      )}
    </div>
  )
})
