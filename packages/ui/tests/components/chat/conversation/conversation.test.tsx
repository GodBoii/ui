import { act, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { Conversation } from '../../../../source/components/chat/conversation/index.js'

function measure(viewport: HTMLElement, scrollHeight: number, clientHeight: number) {
  let top = 0

  Object.defineProperty(viewport, 'scrollHeight', { configurable: true, value: scrollHeight })
  Object.defineProperty(viewport, 'clientHeight', { configurable: true, value: clientHeight })
  Object.defineProperty(viewport, 'scrollTop', {
    configurable: true,
    get: () => top,
    set: (next: number) => {
      top = next
    },
  })

  return {
    scrollTo(next: number) {
      act(() => {
        top = next
        fireEvent.scroll(viewport)
      })
    },
  }
}

describe('Conversation', () => {
  it('is a log with a name', () => {
    const { rerender } = render(<Conversation>Hello</Conversation>)

    expect(screen.getByRole('log', { name: 'Conversation' })).toHaveTextContent('Hello')

    rerender(<Conversation label="Support chat">Hello</Conversation>)

    expect(screen.getByRole('log', { name: 'Support chat' })).toBeInTheDocument()
  })

  it('lets native accessible names take precedence over label props', () => {
    render(
      <Conversation aria-label="Messages from Ada" label="Support chat">
        <Conversation.ScrollButton aria-label="Jump to newest" label="Go to latest" />
      </Conversation>,
    )

    expect(screen.getByRole('log', { name: 'Messages from Ada' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Jump to newest', hidden: true })).toBeInTheDocument()
  })

  it('forwards its ref to the element that scrolls', () => {
    let element: HTMLDivElement | null = null
    render(
      <Conversation
        ref={(node) => {
          element = node
        }}
      >
        Hello
      </Conversation>,
    )

    expect(element).toBe(screen.getByRole('log'))
  })

  it('offers the way back only after someone scrolls up', async () => {
    const user = userEvent.setup()
    const onAtBottomChange = vi.fn()
    render(
      <Conversation smooth={false} onAtBottomChange={onAtBottomChange}>
        <p>Messages</p>
        <Conversation.ScrollButton />
      </Conversation>,
    )

    const viewport = screen.getByRole('log')
    const scroll = measure(viewport, 1000, 200)
    const button = screen.getByRole('button', { name: 'Scroll to the latest message' })

    scroll.scrollTo(800)

    expect(button.parentElement).toHaveAttribute('inert')
    expect(onAtBottomChange).toHaveBeenLastCalledWith(true)

    scroll.scrollTo(300)

    expect(button.parentElement).not.toHaveAttribute('inert')
    expect(onAtBottomChange).toHaveBeenLastCalledWith(false)

    await user.click(button)

    expect(viewport.scrollTop).toBe(1000)
  })

  it('animates the way back to the latest message', async () => {
    const user = userEvent.setup()
    render(
      <Conversation>
        <Conversation.ScrollButton />
      </Conversation>,
    )

    const viewport = screen.getByRole('log')
    const scrollTo = vi.fn()
    const scroll = measure(viewport, 1000, 200)

    viewport.scrollTo = scrollTo
    scroll.scrollTo(300)
    await user.click(screen.getByRole('button', { name: 'Scroll to the latest message' }))

    expect(scrollTo).toHaveBeenCalledWith({ top: 1000, behavior: 'smooth' })
  })

  it('needs the conversation around its button', () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => undefined)

    expect(() => render(<Conversation.ScrollButton />)).toThrow(
      'Conversation.ScrollButton must be rendered inside Conversation.',
    )

    error.mockRestore()
  })
})
