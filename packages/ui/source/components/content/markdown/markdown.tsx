import { forwardRef, useMemo } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'

import { parseBlocks } from './helpers/blocks.js'
import { renderBlocks } from './parts/render.js'
import type { MarkdownProps } from './types.js'

import './markdown.css'

export type {
  MarkdownAlign,
  MarkdownBlockquoteProps,
  MarkdownCodeBlockProps,
  MarkdownComponents,
  MarkdownHeadingProps,
  MarkdownImageProps,
  MarkdownInlineCodeProps,
  MarkdownLinkProps,
  MarkdownParagraphProps,
  MarkdownProps,
  MarkdownTableProps,
} from './types.js'

/**
 * Shows Markdown as the components of the library: headings, paragraphs, emphasis, links, lists
 * with tasks, quotes, tables, rules, images, and code, which is highlighted. It reads the text
 * itself and never writes HTML: raw HTML stays text, and a link or image with an address that is
 * not safe, such as `javascript:`, shows its text alone.
 *
 * Set `streaming` while the text is still arriving, so what is open at the end is shown closed.
 * Pass `components` to show any element your way.
 */
export const Markdown = forwardRef<HTMLDivElement, MarkdownProps>(function Markdown(
  { breaks = false, children, className, components = {}, streaming = false, ...props },
  ref,
) {
  const blocks = useMemo(() => parseBlocks(children), [children])

  return (
    <div
      {...props}
      ref={ref}
      aria-busy={streaming || undefined}
      className={classNames('m4x-markdown', className)}
    >
      {renderBlocks(blocks, { breaks, components, streaming }, true)}
    </div>
  )
})
