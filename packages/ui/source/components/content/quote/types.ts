import type { BlockquoteHTMLAttributes, HTMLAttributes } from 'react'

/** Visual treatment for the quote. */
export type QuoteVariant = 'plain' | 'surface' | 'featured'

/** Props for the quote figure. */
export type QuoteRootProps = HTMLAttributes<HTMLElement> & {
  /** Visual treatment for the quote. @default `'plain'` */
  variant?: QuoteVariant | undefined
}

/** Props for the quoted text, in addition to native `blockquote` attributes. */
export type QuoteTextProps = BlockquoteHTMLAttributes<HTMLQuoteElement>

/** Props for the quote attribution, in addition to native `figcaption` attributes. */
export type QuoteAttributionProps = HTMLAttributes<HTMLElement>

/** Props for the quoted person's name. */
export type QuoteAuthorProps = HTMLAttributes<HTMLSpanElement>

/** Props for a role, organization, or other author detail. */
export type QuoteDetailProps = HTMLAttributes<HTMLSpanElement>

/** Props for the title of the cited work or publication. */
export type QuoteSourceProps = HTMLAttributes<HTMLElement>
