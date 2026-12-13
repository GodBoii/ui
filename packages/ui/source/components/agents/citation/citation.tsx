import { forwardRef, type HTMLAttributes, type ReactNode } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'
import { hostname } from '../../internal/helpers/hostname.js'
import { safeUrl } from '../../internal/helpers/safe-url.js'
import { useMessages } from '../../internal/i18n/messages.js'
import { HoverCard } from '../../overlays/hover-card/hover-card.js'

import { messages } from './messages.js'

import './citation.css'

/** Props for {@link Citation}, in addition to native `a` attributes. */
export type CitationProps = Omit<HTMLAttributes<HTMLAnchorElement>, 'children' | 'title'> & {
  /** The number or mark that is shown in the text, such as `1`. */
  index: number | string
  /** The name of the page. */
  title: string
  /** Where the source is. An address that could run code is not followed. */
  href: string
  /** What the page says about the claim, shown in the card. */
  description?: ReactNode | undefined
}

/**
 * A mark inside a sentence that points to the source of what it says. The mark links to the page,
 * and a card with its name, its site, and what it says opens when the mark is hovered or focused.
 */
export const Citation = forwardRef<HTMLAnchorElement, CitationProps>(function Citation(
  { className, description, href, index, title, ...props },
  ref,
) {
  const text = useMessages(messages)
  const safe = safeUrl(href)
  const site = hostname(href)
  const label = `${text.source(String(index))}: ${title}`
  const classes = classNames('m4x-citation', className)

  return (
    <HoverCard>
      <HoverCard.Trigger>
        {safe === undefined ? (
          <span aria-label={label} className={classes} role="note" tabIndex={0}>
            {index}
          </span>
        ) : (
          <a
            {...props}
            ref={ref}
            aria-label={label}
            className={classes}
            href={safe}
            rel="noopener noreferrer"
            target="_blank"
          >
            {index}
          </a>
        )}
      </HoverCard.Trigger>
      <HoverCard.Content className="m4x-citation__card" side="top">
        <span className="m4x-citation__title">{title}</span>
        {site !== '' && <span className="m4x-citation__site">{site}</span>}
        {description !== undefined && (
          <span className="m4x-citation__description">{description}</span>
        )}
      </HoverCard.Content>
    </HoverCard>
  )
})
