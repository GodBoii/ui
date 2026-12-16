import { type ButtonHTMLAttributes, forwardRef } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'

import './connection-handle.css'

export type ConnectionHandleProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  /** Name including the node and port. */
  label: string
  /** Marks the current connection origin. */
  active?: boolean | undefined
}

/** Activate a source, then a destination. The application owns connection rules. */
export const ConnectionHandle = forwardRef<HTMLButtonElement, ConnectionHandleProps>(
  function ConnectionHandle({ label, active = false, className, ...props }, ref) {
    return (
      <button
        {...props}
        ref={ref}
        type="button"
        aria-pressed={active}
        aria-label={label}
        className={classNames('m4x-connection-handle', className)}
      />
    )
  },
)
