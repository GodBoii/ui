import type { ReactElement } from 'react'

import { Link } from '../../../navigation/link/link.js'
import { Heading, type HeadingSize } from '../../../text/heading/heading.js'
import { Paragraph } from '../../../text/paragraph/paragraph.js'
import { CodeBlock } from '../../code-block/code-block.js'
import { useHighlightedCode } from '../../code-block/highlighter.js'
import { Table } from '../../table/table.js'
import type {
  MarkdownBlockquoteProps,
  MarkdownCodeBlockProps,
  MarkdownHeadingProps,
  MarkdownImageProps,
  MarkdownInlineCodeProps,
  MarkdownLinkProps,
  MarkdownParagraphProps,
  MarkdownTableProps,
} from '../types.js'

const sizes: { [level in MarkdownHeadingProps['level']]: HeadingSize } = {
  1: 'large',
  2: 'medium',
  3: 'small',
  4: 'extra-small',
  5: 'extra-small',
  6: 'extra-small',
}

export function HeadingView({ children, level }: MarkdownHeadingProps): ReactElement {
  return (
    <Heading className="m4x-markdown__heading" level={level} size={sizes[level]}>
      {children}
    </Heading>
  )
}

export function ParagraphView({ children }: MarkdownParagraphProps): ReactElement {
  return <Paragraph className="m4x-markdown__paragraph">{children}</Paragraph>
}

export function LinkView({ children, href, title }: MarkdownLinkProps): ReactElement {
  const external = /^https?:\/\//i.test(href)

  return (
    <Link
      href={href}
      {...(title !== undefined && { title })}
      {...(external && { rel: 'noopener noreferrer', target: '_blank' })}
    >
      {children}
    </Link>
  )
}

export function ImageView({ alt, src, title }: MarkdownImageProps): ReactElement {
  return (
    <img
      alt={alt}
      className="m4x-markdown__image"
      loading="lazy"
      src={src}
      {...(title !== undefined && { title })}
    />
  )
}

export function InlineCodeView({ children }: MarkdownInlineCodeProps): ReactElement {
  return <code className="m4x-markdown__code">{children}</code>
}

export function BlockquoteView({ children }: MarkdownBlockquoteProps): ReactElement {
  return <blockquote className="m4x-markdown__quote">{children}</blockquote>
}

export function CodeBlockView({ closed, code, language }: MarkdownCodeBlockProps): ReactElement {
  // Code that is still arriving is not colored: it would flash with every piece.
  const lines = useHighlightedCode(code, closed && language ? language : 'text')
  const copy = <CodeBlock.CopyButton value={code} />

  return (
    <CodeBlock className="m4x-markdown__code-block">
      {language ? (
        <CodeBlock.Header>
          <CodeBlock.Title>{language}</CodeBlock.Title>
          <CodeBlock.Actions>{copy}</CodeBlock.Actions>
        </CodeBlock.Header>
      ) : (
        <CodeBlock.Actions>{copy}</CodeBlock.Actions>
      )}
      <CodeBlock.Content>
        {lines.map((line, index) => (
          <CodeBlock.Line key={index}>{line}</CodeBlock.Line>
        ))}
      </CodeBlock.Content>
    </CodeBlock>
  )
}

export function TableView({ align, header, rows }: MarkdownTableProps): ReactElement {
  return (
    <Table>
      <Table.Header>
        <Table.Row>
          {header.map((cell, column) => (
            <Table.Head key={column} align={align[column] ?? 'start'}>
              {cell}
            </Table.Head>
          ))}
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {rows.map((row, at) => (
          <Table.Row key={at}>
            {row.map((cell, column) => (
              <Table.Cell key={column} align={align[column] ?? 'start'}>
                {cell}
              </Table.Cell>
            ))}
          </Table.Row>
        ))}
      </Table.Body>
    </Table>
  )
}
