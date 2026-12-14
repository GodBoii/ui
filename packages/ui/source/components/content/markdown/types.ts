import type { HTMLAttributes, ReactNode } from 'react'

/** Horizontal alignment of a column of a table. */
export type MarkdownAlign = 'start' | 'center' | 'end'

/** Props of the component that shows a heading. */
export interface MarkdownHeadingProps {
  /** Level of the heading, from 1 to 6. */
  level: 1 | 2 | 3 | 4 | 5 | 6
  children: ReactNode
}

/** Props of the component that shows a paragraph. */
export interface MarkdownParagraphProps {
  children: ReactNode
}

/** Props of the component that shows a link. `href` is already checked to be safe. */
export interface MarkdownLinkProps {
  href: string
  title: string | undefined
  children: ReactNode
}

/** Props of the component that shows an image. `src` is already checked to be safe. */
export interface MarkdownImageProps {
  src: string
  alt: string
  title: string | undefined
}

/** Props of the component that shows code inside a line of text. */
export interface MarkdownInlineCodeProps {
  children: string
}

/** Props of the component that shows a block of code. */
export interface MarkdownCodeBlockProps {
  /** The code, without the fences. */
  code: string
  /** The language written after the opening fence, if any. */
  language: string | undefined
  /** Whether the closing fence has arrived. It is `false` while the code is still being written. */
  closed: boolean
}

/** Props of the component that shows a quote. */
export interface MarkdownBlockquoteProps {
  children: ReactNode
}

/** Props of the component that shows a table. */
export interface MarkdownTableProps {
  /** Alignment of each column. `null` leaves the column as it is. */
  align: readonly (MarkdownAlign | null)[]
  /** The cells of the header row. */
  header: readonly ReactNode[]
  /** The cells of each row, in the order of the columns. */
  rows: readonly (readonly ReactNode[])[]
}

/**
 * Components that show the elements of the text in place of the built-in ones. They are rendered
 * as components, so they can use hooks.
 */
export interface MarkdownComponents {
  /** Shows a heading. */
  heading?: ((props: MarkdownHeadingProps) => ReactNode) | undefined
  /** Shows a paragraph. */
  paragraph?: ((props: MarkdownParagraphProps) => ReactNode) | undefined
  /** Shows a link. */
  link?: ((props: MarkdownLinkProps) => ReactNode) | undefined
  /** Shows an image. */
  image?: ((props: MarkdownImageProps) => ReactNode) | undefined
  /** Shows code inside a line of text. */
  inlineCode?: ((props: MarkdownInlineCodeProps) => ReactNode) | undefined
  /** Shows a block of code. */
  codeBlock?: ((props: MarkdownCodeBlockProps) => ReactNode) | undefined
  /** Shows a quote. */
  blockquote?: ((props: MarkdownBlockquoteProps) => ReactNode) | undefined
  /** Shows a table. */
  table?: ((props: MarkdownTableProps) => ReactNode) | undefined
}

/** Props for {@link Markdown}, in addition to native `div` attributes. */
export type MarkdownProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
  /** The Markdown to show. */
  children: string
  /**
   * Whether the text is still being written, as an answer that streams. What is open at the end,
   * such as bold text or a link that has no address yet, is shown closed instead of as symbols.
   * @default `false`
   */
  streaming?: boolean | undefined
  /**
   * Whether a line break inside a paragraph is shown as a break. Otherwise it is a space, as in
   * Markdown documents.
   * @default `false`
   */
  breaks?: boolean | undefined
  /** Components that show elements in place of the built-in ones. */
  components?: MarkdownComponents | undefined
}
