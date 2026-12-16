import { forwardRef } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'

import type {
  QuoteAttributionProps,
  QuoteAuthorProps,
  QuoteDetailProps,
  QuoteRootProps,
  QuoteSourceProps,
  QuoteTextProps,
} from './types.js'

import './quote.css'

const Root = forwardRef<HTMLElement, QuoteRootProps>(function QuoteRoot(
  { className, variant = 'plain', ...props },
  ref,
) {
  return (
    <figure
      {...props}
      ref={ref}
      className={classNames('m4x-quote', `m4x-quote--${variant}`, className)}
    />
  )
})

const Text = forwardRef<HTMLQuoteElement, QuoteTextProps>(function QuoteText(
  { className, ...props },
  ref,
) {
  return <blockquote {...props} ref={ref} className={classNames('m4x-quote__text', className)} />
})

const Attribution = forwardRef<HTMLElement, QuoteAttributionProps>(function QuoteAttribution(
  { className, ...props },
  ref,
) {
  return (
    <figcaption {...props} ref={ref} className={classNames('m4x-quote__attribution', className)} />
  )
})

const Author = forwardRef<HTMLSpanElement, QuoteAuthorProps>(function QuoteAuthor(
  { className, ...props },
  ref,
) {
  return <span {...props} ref={ref} className={classNames('m4x-quote__author', className)} />
})

const Detail = forwardRef<HTMLSpanElement, QuoteDetailProps>(function QuoteDetail(
  { className, ...props },
  ref,
) {
  return <span {...props} ref={ref} className={classNames('m4x-quote__detail', className)} />
})

const Source = forwardRef<HTMLElement, QuoteSourceProps>(function QuoteSource(
  { className, ...props },
  ref,
) {
  return <cite {...props} ref={ref} className={classNames('m4x-quote__source', className)} />
})

type QuoteRootComponent = typeof Root

export interface QuoteComponent extends QuoteRootComponent {
  /** The cited words. Keeps the attribution outside the quotation. */
  Text: typeof Text
  /** The person, role, and source associated with the quote. */
  Attribution: typeof Attribution
  /** The name of the person who said or wrote the quote. */
  Author: typeof Author
  /** The author's role, organization, or other identifying detail. */
  Detail: typeof Detail
  /** The title of a cited work or publication. */
  Source: typeof Source
}

/** A quotation with an optional attribution, for testimonials and editorial content. */
export const Quote: QuoteComponent = Object.assign(Root, {
  Text,
  Attribution,
  Author,
  Detail,
  Source,
})
