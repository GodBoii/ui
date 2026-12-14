import {
  Children,
  forwardRef,
  type ForwardRefExoticComponent,
  type HTMLAttributes,
  type ReactNode,
  type RefAttributes,
  useRef,
} from 'react'

import { Globe } from '../../../icons/index.js'
import { classNames } from '../../internal/helpers/class-names.js'
import { hostname } from '../../internal/helpers/hostname.js'
import { safeUrl } from '../../internal/helpers/safe-url.js'
import { useMessages } from '../../internal/i18n/messages.js'
import { AnimatedHighlight } from '../../internal/primitives/animated-highlight/animated-highlight.js'
import { useHighlightTarget } from '../../internal/primitives/animated-highlight/use-highlight-target.js'
import { Trace, type TraceProps } from '../trace/trace.js'

import { messages } from './messages.js'

import './sources.css'

/** Props for {@link Sources}, in addition to those of {@link Trace} except its status. */
export type SourcesProps = Omit<TraceProps, 'children' | 'expandable' | 'status'> & {
  /** Replaces the title, which counts the sources. */
  title?: ReactNode | undefined
  /** One `Sources.Item` for each source. */
  children?: ReactNode | undefined
}

/** Props for {@link Sources.Item}, in addition to native `a` attributes. */
export type SourcesItemProps = Omit<HTMLAttributes<HTMLAnchorElement>, 'title'> & {
  /** Where the source is. An address that could run code is not followed. */
  href: string
  /** The name of the page. */
  title: ReactNode
  /** A line about what the page says. */
  description?: ReactNode | undefined
}

const SourcesItem = forwardRef<HTMLAnchorElement, SourcesItemProps>(function SourcesItem(
  { className, description, href, title, ...props },
  ref,
) {
  const safe = safeUrl(href)
  const site = hostname(href)
  const content = (
    <>
      <Globe aria-hidden="true" className="m4x-sources__icon" />
      <span className="m4x-sources__text">
        <span className="m4x-sources__title">{title}</span>
        {site !== '' && <span className="m4x-sources__site">{site}</span>}
        {description !== undefined && (
          <span className="m4x-sources__description">{description}</span>
        )}
      </span>
    </>
  )

  return safe === undefined ? (
    <span className={classNames('m4x-sources__item', className)}>{content}</span>
  ) : (
    <a
      {...props}
      ref={ref}
      className={classNames('m4x-sources__item', className)}
      href={safe}
      rel="noopener noreferrer"
      target="_blank"
    >
      {content}
    </a>
  )
})

const SourcesRoot = forwardRef<HTMLDivElement, SourcesProps>(function SourcesRoot(
  { children, className, title, ...props },
  ref,
) {
  const text = useMessages(messages)
  const items = Children.toArray(children)
  const container = useRef<HTMLDivElement>(null)
  const highlight = useHighlightTarget({
    containerRef: container,
    enabled: true,
    selector: 'a.m4x-sources__item',
  })

  return (
    <Trace {...props} ref={ref} className={classNames('m4x-sources', className)} status="complete">
      <Trace.Trigger icon={<Globe aria-hidden="true" />}>
        {title ?? text.used(items.length)}
      </Trace.Trigger>
      <Trace.Content>
        <div
          ref={container}
          className="m4x-sources__scroll"
          onBlurCapture={highlight.handleBlurCapture}
          onFocusCapture={highlight.handleFocusCapture}
          onPointerLeave={highlight.handlePointerLeave}
          onPointerOver={highlight.handlePointerOver}
        >
          <AnimatedHighlight followTargetShape />
          <ul className="m4x-sources__list">
            {items.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
      </Trace.Content>
    </Trace>
  )
})

/**
 * The pages an answer is based on, folded under a line that counts them. Each source links to its
 * page, opens in a new tab, and shows its site.
 */
export interface SourcesComponent extends ForwardRefExoticComponent<
  SourcesProps & RefAttributes<HTMLDivElement>
> {
  /** One source: a link with the name of the page, its site, and a line about it. */
  Item: typeof SourcesItem
}

export const Sources: SourcesComponent = Object.assign(SourcesRoot, { Item: SourcesItem })
