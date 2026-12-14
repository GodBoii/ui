import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { Message, type MessagePart } from '../../../../source/components/chat/message/index.js'
import { LocaleProvider } from '../../../../source/components/content/locale-provider/index.js'

describe('Message', () => {
  it('describes where it comes from and how it looks', () => {
    const { rerender } = render(<Message data-testid="message" />)

    expect(screen.getByTestId('message')).toHaveAttribute('data-from', 'other')
    expect(screen.getByTestId('message')).toHaveAttribute('data-variant', 'bubble')

    rerender(<Message data-testid="message" from="self" variant="plain" />)

    expect(screen.getByTestId('message')).toHaveAttribute('data-from', 'self')
    expect(screen.getByTestId('message')).toHaveAttribute('data-variant', 'plain')
  })

  it('waits for its exit opacity transition before calling the completion handlers', () => {
    const onExitComplete = vi.fn()
    const onTransitionEnd = vi.fn()
    const { rerender } = render(
      <Message
        data-testid="message"
        onExitComplete={onExitComplete}
        onTransitionEnd={onTransitionEnd}
      />,
    )
    const message = screen.getByTestId('message')

    rerender(
      <Message
        data-testid="message"
        onExitComplete={onExitComplete}
        onTransitionEnd={onTransitionEnd}
        presence="exiting"
      />,
    )

    expect(message).toHaveAttribute('inert')

    fireEvent.transitionEnd(message, { propertyName: 'transform' })

    expect(onExitComplete).not.toHaveBeenCalled()

    fireEvent.transitionEnd(message, { propertyName: 'opacity' })

    expect(onExitComplete).toHaveBeenCalledOnce()
    expect(onTransitionEnd).toHaveBeenCalledTimes(2)
  })

  it('composes its parts', () => {
    render(
      <Message>
        <Message.Avatar>AL</Message.Avatar>
        <Message.Body>
          <Message.Header>Ada</Message.Header>
          <Message.Content>Hello</Message.Content>
          <Message.Actions>
            <button type="button">Copy</button>
          </Message.Actions>
        </Message.Body>
      </Message>,
    )

    expect(screen.getByText('Hello')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Copy' })).toBeInTheDocument()
  })

  it('moves one animated highlight between hovered actions', async () => {
    const user = userEvent.setup()
    const onBlurCapture = vi.fn()
    const onFocusCapture = vi.fn()
    const onPointerLeave = vi.fn()
    const onPointerOver = vi.fn()
    const { container } = render(
      <Message.Actions
        onBlurCapture={onBlurCapture}
        onFocusCapture={onFocusCapture}
        onPointerLeave={onPointerLeave}
        onPointerOver={onPointerOver}
      >
        <button type="button">Copy</button>
        <button type="button">Delete</button>
      </Message.Actions>,
    )
    const copy = screen.getByRole('button', { name: 'Copy' })
    const deleteButton = screen.getByRole('button', { name: 'Delete' })

    expect(container.querySelectorAll('.m4x-animated-highlight')).toHaveLength(1)

    await user.hover(copy)

    expect(copy).toHaveAttribute('data-highlighted')
    expect(deleteButton).not.toHaveAttribute('data-highlighted')
    expect(onPointerOver).toHaveBeenCalled()

    await user.hover(deleteButton)

    expect(deleteButton).toHaveAttribute('data-highlighted')
    expect(copy).not.toHaveAttribute('data-highlighted')

    await user.unhover(deleteButton)
    await user.tab()
    await user.tab()

    expect(onPointerLeave).toHaveBeenCalled()
    expect(onFocusCapture).toHaveBeenCalled()
    expect(onBlurCapture).toHaveBeenCalled()
  })

  describe('Parts', () => {
    const parts: MessagePart[] = [
      { type: 'text', text: 'Here it is' },
      { type: 'image', alt: 'A chart', src: 'chart.png' },
      { type: 'file', name: 'report.pdf', href: '/report.pdf' },
      { type: 'file', name: 'draft.txt' },
    ]

    it('shows text, image, and file parts without a renderer of your own', () => {
      render(<Message.Parts parts={parts} />)

      expect(screen.getByText('Here it is')).toBeInTheDocument()
      expect(screen.getByRole('img', { name: 'A chart' })).toHaveAttribute('src', 'chart.png')
      expect(screen.getByRole('link', { name: 'report.pdf' })).toHaveAttribute(
        'href',
        '/report.pdf',
      )
      expect(screen.getByText('draft.txt').closest('a')).toBeNull()
    })

    it('shows a type of your own with its renderer, which wins over the built-in one', () => {
      type Part = MessagePart | { type: 'status'; label: string }

      render(
        <Message.Parts<Part>
          parts={[
            { type: 'text', text: 'plain' },
            { type: 'status', label: 'Thinking' },
          ]}
          renderers={{
            status: (part) => <em>{part.label}</em>,
            text: (part) => <strong>{part.text}</strong>,
          }}
        />,
      )

      expect(screen.getByText('Thinking').tagName).toBe('EM')
      expect(screen.getByText('plain').tagName).toBe('STRONG')
    })

    it('uses the renderers registered above, and lets the closest win', () => {
      type Part = MessagePart | { type: 'status'; label: string }
      const status: Part[] = [{ type: 'status', label: 'Working' }]

      render(
        <Message.Renderers<Part> renderers={{ status: (part) => <i>{part.label}</i> }}>
          <Message.Parts parts={status} />
          <Message.Renderers<Part> renderers={{ status: (part) => <b>{part.label}</b> }}>
            <Message.Parts parts={status} />
          </Message.Renderers>
        </Message.Renderers>,
      )

      const [outer, inner] = screen.getAllByText('Working')

      expect(outer?.tagName).toBe('I')
      expect(inner?.tagName).toBe('B')
    })

    it('leaves out a part with no renderer, unless there is a fallback', () => {
      type Part = MessagePart | { type: 'unknown' }
      const unknown: Part[] = [{ type: 'unknown' }]
      const { container, rerender } = render(<Message.Parts parts={unknown} />)

      expect(container.firstElementChild).toBeEmptyDOMElement()

      rerender(
        <Message.Parts fallback={(part) => <span>No view for {part.type}</span>} parts={unknown} />,
      )

      expect(screen.getByText('No view for unknown')).toBeInTheDocument()
    })

    it('passes the position of the part to its renderer', () => {
      render(
        <Message.Parts
          parts={[
            { type: 'text', text: 'a' },
            { type: 'text', text: 'b' },
          ]}
          renderers={{ text: (part, index) => <span>{`${String(index)}:${part.text}`}</span> }}
        />,
      )

      expect(screen.getByText('0:a')).toBeInTheDocument()
      expect(screen.getByText('1:b')).toBeInTheDocument()
    })
  })

  describe('Time', () => {
    it('writes the moment as a time element', () => {
      render(
        <Message.Time
          format={{ timeStyle: 'short', timeZone: 'UTC' }}
          locale="en-US"
          value="2026-03-02T09:41:00Z"
        />,
      )

      const time = screen.getByText('9:41 AM')

      expect(time.tagName).toBe('TIME')
      expect(time).toHaveAttribute('datetime', '2026-03-02T09:41:00.000Z')
    })

    it('follows the language of the page unless it is given one', () => {
      render(
        <LocaleProvider locale="es">
          <Message.Time format={{ month: 'long', timeZone: 'UTC' }} value="2026-03-02T09:41:00Z" />
        </LocaleProvider>,
      )

      expect(screen.getByText('marzo')).toBeInTheDocument()
    })

    it('shows nothing for a value that is not a date', () => {
      const { container } = render(<Message.Time value="not a date" />)

      expect(container).toBeEmptyDOMElement()
    })
  })
})
