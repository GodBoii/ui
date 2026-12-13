import { forwardRef, useEffect, useRef } from 'react'

import { Badge } from '../../content/badge/badge.js'
import { CodeBlock, type CodeBlockProps } from '../../content/code-block/code-block.js'
import { Spinner } from '../../feedback/spinner/spinner.js'
import { classNames } from '../../internal/helpers/class-names.js'
import { useMessages } from '../../internal/i18n/messages.js'

import { parseAnsi, stripAnsi } from './helpers/ansi.js'
import { messages } from './messages.js'

import './terminal-output.css'

/** Props for {@link TerminalOutput}, in addition to those of a code block. */
export type TerminalOutputProps = Omit<CodeBlockProps, 'children' | 'variant'> & {
  /** What the command wrote. Colors, bold, and underline written as ANSI sequences are shown. */
  output: string
  /** The command that ran. It is shown in the header after a prompt. */
  command?: string | undefined
  /** Name of the terminal. Defaults to the translated `Terminal`, and is hidden when there is a command. */
  title?: string | undefined
  /**
   * Whether the command is still running. The output follows its end, and a spinner is shown.
   * @default `false`
   */
  streaming?: boolean | undefined
  /** How the command ended. Anything but 0 is shown as a failure. */
  exitCode?: number | undefined
}

/**
 * The output of a command, in a window with the command above it. It reads ANSI colors, follows
 * the end of the output while the command runs, and says how it ended.
 */
export const TerminalOutput = forwardRef<HTMLDivElement, TerminalOutputProps>(
  function TerminalOutput(
    { className, command, exitCode, output, streaming = false, title, ...props },
    ref,
  ) {
    const text = useMessages(messages)
    const body = useRef<HTMLPreElement>(null)

    useEffect(() => {
      if (streaming && body.current) {
        body.current.scrollTop = body.current.scrollHeight
      }
    }, [output, streaming])

    return (
      <CodeBlock
        {...props}
        ref={ref}
        aria-busy={streaming || undefined}
        className={classNames('m4x-terminal-output', className)}
        variant={exitCode !== undefined && exitCode !== 0 ? 'danger' : 'default'}
      >
        <CodeBlock.Header>
          <CodeBlock.Title>
            {command === undefined ? (
              (title ?? text.terminal)
            ) : (
              <span className="m4x-terminal-output__command">
                <span aria-hidden="true" className="m4x-terminal-output__prompt">
                  $
                </span>{' '}
                {command}
              </span>
            )}
          </CodeBlock.Title>
          <CodeBlock.Actions>
            {streaming && <Spinner aria-label={text.terminal} size="small" />}
            {exitCode !== undefined && (
              <Badge variant={exitCode === 0 ? 'success' : 'danger'}>{text.exit(exitCode)}</Badge>
            )}
            <CodeBlock.CopyButton value={stripAnsi(output)} />
          </CodeBlock.Actions>
        </CodeBlock.Header>
        <CodeBlock.Content ref={body} wrap>
          {parseAnsi(output).map((line, index) => (
            <CodeBlock.Line key={index}>
              {line.map((segment, at) => (
                <span
                  key={at}
                  className="m4x-terminal-output__segment"
                  data-bold={segment.style.bold === true ? '' : undefined}
                  data-color={segment.style.color}
                  data-dim={segment.style.dim === true ? '' : undefined}
                  data-underline={segment.style.underline === true ? '' : undefined}
                >
                  {segment.text}
                </span>
              ))}
            </CodeBlock.Line>
          ))}
        </CodeBlock.Content>
      </CodeBlock>
    )
  },
)
