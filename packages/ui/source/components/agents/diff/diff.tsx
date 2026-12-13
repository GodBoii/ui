import { forwardRef, useMemo } from 'react'

import { CodeBlock, type CodeBlockProps } from '../../content/code-block/code-block.js'
import { classNames } from '../../internal/helpers/class-names.js'
import { useMessages } from '../../internal/i18n/messages.js'

import { collapse, count, diffLines, parsePatch } from './helpers/diff.js'
import { messages } from './messages.js'

import '../../internal/styles/visually-hidden.css'
import './diff.css'

/** Props for {@link Diff}, in addition to those of a code block. Give `patch`, or `before` and `after`. */
export type DiffProps = Omit<CodeBlockProps, 'children' | 'variant'> & {
  /** The change, as a unified diff, such as the output of `git diff`. Used when it is given. */
  patch?: string | undefined
  /** The text before the change, to compare with `after`. */
  before?: string | undefined
  /** The text after the change, to compare with `before`. */
  after?: string | undefined
  /** The name of the file, shown in the header. */
  filename?: string | undefined
  /**
   * How many unchanged lines are shown around each change when comparing `before` and `after`.
   * Pass `Infinity` to show them all.
   * @default `3`
   */
  context?: number | undefined
  /**
   * Wraps long lines instead of scrolling.
   * @default `false`
   */
  wrap?: boolean | undefined
}

const variants = {
  added: 'added',
  context: 'default',
  hunk: 'highlighted',
  removed: 'removed',
} as const

/**
 * A change to a text, line by line: what was added, what was removed, and the lines around it.
 * Give it a unified diff, or two texts to compare. It counts the changes in the header, and marks
 * each line with a sign as well as a color.
 */
export const Diff = forwardRef<HTMLDivElement, DiffProps>(function Diff(
  { after, before, className, context = 3, filename, patch, wrap = false, ...props },
  ref,
) {
  const text = useMessages(messages)
  const lines = useMemo(
    () =>
      patch === undefined
        ? collapse(diffLines(before ?? '', after ?? ''), context)
        : parsePatch(patch),
    [after, before, context, patch],
  )
  const { added, removed } = count(lines)
  const copy = lines
    .filter((line) => line.kind === 'added' || line.kind === 'context')
    .map((line) => line.text)
    .join('\n')

  return (
    <CodeBlock {...props} ref={ref} className={classNames('m4x-diff', className)}>
      <CodeBlock.Header>
        <CodeBlock.Title>{filename}</CodeBlock.Title>
        <CodeBlock.Actions>
          <span className="m4x-diff__summary" title={text.summary(added, removed)}>
            <span className="m4x-diff__added">+{added}</span>
            <span className="m4x-diff__removed">−{removed}</span>
            <span className="m4x-visually-hidden">{text.summary(added, removed)}</span>
          </span>
          <CodeBlock.CopyButton value={copy} />
        </CodeBlock.Actions>
      </CodeBlock.Header>
      <CodeBlock.Content wrap={wrap}>
        {lines.map((line, index) => (
          <CodeBlock.Line key={index} variant={variants[line.kind]}>
            {line.kind === 'hunk' && line.text === '' ? '⋯' : line.text}
          </CodeBlock.Line>
        ))}
      </CodeBlock.Content>
    </CodeBlock>
  )
})
