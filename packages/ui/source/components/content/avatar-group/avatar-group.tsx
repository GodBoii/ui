import { Children, type CSSProperties, forwardRef } from 'react'

import { useMessages } from '../../internal/i18n/messages.js'

import { itemKey } from './helpers/item-key.js'
import { messages } from './messages.js'
import type { AvatarGroupProps } from './types.js'

import './avatar-group.css'

export type { AvatarGroupProps } from './types.js'

type AvatarGroupStyle = CSSProperties & {
  '--_avatar-group-overlap': string
}

/**
 * Arranges items with overlap and optionally limits how many are shown.
 * The hidden-items indicator is not included in the `max` limit.
 */
export const AvatarGroup = forwardRef<HTMLDivElement, AvatarGroupProps>(function AvatarGroup(
  { children, className, max, size = 'medium', orientation = 'horizontal', overflow, ...props },
  ref,
) {
  const text = useMessages(messages)
  const items = Children.toArray(children)
  const limit =
    max === undefined || !Number.isFinite(max) ? items.length : Math.max(0, Math.floor(max))
  const visibleItems = items.slice(0, limit)
  const hiddenCount = items.length - visibleItems.length
  const style: AvatarGroupStyle = {
    ...props.style,
    '--_avatar-group-overlap': 'calc(var(--_avatar-group-size) * 0.22)',
  }
  const classes = [
    'm4x-avatar-group',
    `m4x-avatar-group--${size}`,
    `m4x-avatar-group--${orientation}`,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div ref={ref} {...props} className={classes} style={style}>
      {visibleItems.map((item, index) => (
        <div className="m4x-avatar-group__item" key={itemKey(item, index)}>
          {item}
        </div>
      ))}
      {hiddenCount > 0 && (
        <div className="m4x-avatar-group__item">
          <span
            className="m4x-avatar-group__overflow"
            role="img"
            aria-label={text.more(hiddenCount)}
          >
            <span aria-hidden="true">
              {overflow === undefined ? `+${String(hiddenCount)}` : overflow}
            </span>
          </span>
        </div>
      )}
    </div>
  )
})
