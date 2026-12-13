import { Fragment, type ReactNode } from 'react'

import { Separator } from '../../separator/separator.js'
import type { Block, Inline } from '../helpers/ast.js'
import { parseInline } from '../helpers/inline.js'
import type { MarkdownComponents } from '../types.js'

import {
  BlockquoteView,
  CodeBlockView,
  HeadingView,
  ImageView,
  InlineCodeView,
  LinkView,
  ParagraphView,
  TableView,
} from './defaults.js'

export interface RenderContext {
  breaks: boolean
  components: MarkdownComponents
  streaming: boolean
}

function renderInline(nodes: Inline[], context: RenderContext): ReactNode[] {
  const { components } = context
  const Link = components.link ?? LinkView
  const Image = components.image ?? ImageView
  const InlineCode = components.inlineCode ?? InlineCodeView

  return nodes.map((node, index) => {
    switch (node.type) {
      case 'text':
        return <Fragment key={index}>{node.value}</Fragment>
      case 'code':
        return <InlineCode key={index}>{node.value}</InlineCode>
      case 'strong':
        return <strong key={index}>{renderInline(node.children, context)}</strong>
      case 'emphasis':
        return <em key={index}>{renderInline(node.children, context)}</em>
      case 'strike':
        return <del key={index}>{renderInline(node.children, context)}</del>
      case 'link':
        return (
          <Link key={index} href={node.href} title={node.title}>
            {renderInline(node.children, context)}
          </Link>
        )
      case 'image':
        return <Image key={index} alt={node.alt} src={node.src} title={node.title} />
      case 'break':
        return <br key={index} />
      case 'soft':
        return context.breaks ? <br key={index} /> : <Fragment key={index}>{'\n'}</Fragment>
      default:
        return null
    }
  })
}

function text(source: string, context: RenderContext, tail: boolean): ReactNode[] {
  return renderInline(parseInline(source, { lenient: context.streaming && tail }), context)
}

/**
 * Shows blocks as elements. `tail` marks the blocks at the end of the text, which are the ones
 * still being written while it streams.
 */
export function renderBlocks(blocks: Block[], context: RenderContext, tail: boolean): ReactNode[] {
  const { components } = context
  const Heading = components.heading ?? HeadingView
  const Paragraph = components.paragraph ?? ParagraphView
  const Blockquote = components.blockquote ?? BlockquoteView
  const CodeBlock = components.codeBlock ?? CodeBlockView
  const Table = components.table ?? TableView

  return blocks.map((block, index) => {
    const last = tail && index === blocks.length - 1

    switch (block.type) {
      case 'paragraph':
        return <Paragraph key={index}>{text(block.text, context, last)}</Paragraph>
      case 'heading':
        return (
          <Heading key={index} level={block.level}>
            {text(block.text, context, last)}
          </Heading>
        )
      case 'code':
        return (
          <CodeBlock
            key={index}
            closed={block.closed}
            code={block.value}
            language={block.language}
          />
        )
      case 'quote':
        return <Blockquote key={index}>{renderBlocks(block.children, context, last)}</Blockquote>
      case 'rule':
        return <Separator key={index} className="m4x-markdown__rule" />
      case 'table':
        return (
          <Table
            key={index}
            align={block.align}
            header={block.header.map((cell) => text(cell, context, false))}
            rows={block.rows.map((row) => row.map((cell) => text(cell, context, false)))}
          />
        )
      case 'list': {
        const List = block.ordered ? 'ol' : 'ul'

        return (
          <List
            key={index}
            className="m4x-markdown__list"
            {...(block.ordered && block.start !== 1 && { start: block.start })}
          >
            {block.items.map((item, at) => {
              const lastItem = last && at === block.items.length - 1
              const [lead, ...rest] = item.children
              const unwrapped = !block.loose && lead?.type === 'paragraph'

              return (
                <li
                  key={at}
                  className="m4x-markdown__item"
                  data-task={item.checked === null ? undefined : ''}
                >
                  {item.checked !== null && (
                    <input
                      checked={item.checked}
                      className="m4x-markdown__checkbox"
                      disabled
                      type="checkbox"
                    />
                  )}
                  {unwrapped
                    ? [
                        ...text(lead.text, context, lastItem && rest.length === 0),
                        ...renderBlocks(rest, context, lastItem),
                      ]
                    : renderBlocks(item.children, context, lastItem)}
                </li>
              )
            })}
          </List>
        )
      }

      default:
        return null
    }
  })
}
