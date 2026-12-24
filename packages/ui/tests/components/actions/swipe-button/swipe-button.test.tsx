import { act, fireEvent, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import {
  SwipeButton as PublicSwipeButton,
  SwipeButton,
} from '../../../../source/components/actions/swipe-button/index.js'

afterEach(() => {
  vi.useRealTimers()
})

function trackOf(container: HTMLElement): HTMLElement {
  const track = container.querySelector<HTMLElement>('.m4x-swipe-button')

  if (!track) {
    throw new Error('SwipeButton track not rendered')
  }

  return track
}

function place(container: HTMLElement, rtl = false) {
  const track = trackOf(container)
  const handle = screen.getByRole('button', { name: 'Slide to pay' })
  track.getBoundingClientRect = () => new DOMRect(0, 0, 300, 36)
  const left = rtl ? 300 - 4 - 28 : 4
  handle.getBoundingClientRect = () => new DOMRect(left, 4, 28, 28)

  return { track, handle }
}

describe('SwipeButton', () => {
  it('renders its label and a handle named by it', () => {
    const { container } = render(<SwipeButton>Slide to pay</SwipeButton>)

    const track = container.querySelector('.m4x-swipe-button')
    const handle = screen.getByRole('button', { name: 'Slide to pay' })

    expect(track).toHaveClass('m4x-swipe-button--primary', 'm4x-swipe-button--medium')
    expect(track).toHaveAttribute('data-tone', 'normal')
    expect(handle).toHaveAttribute('type', 'button')
    expect(handle).not.toHaveAttribute('aria-busy')
    expect(handle.querySelector('.m4x-mirrored')).toBeInTheDocument()
    expect(container.querySelector('.m4x-swipe-button__fill')).toBeNull()
  })

  it('moves to the activated state with a check, then returns after the timeout', () => {
    vi.useFakeTimers()
    const onConfirm = vi.fn()
    const { container } = render(<SwipeButton onConfirm={onConfirm}>Slide to pay</SwipeButton>)
    const track = trackOf(container)
    const handle = screen.getByRole('button', { name: 'Slide to pay' })

    fireEvent.click(handle)

    expect(onConfirm).toHaveBeenCalledOnce()
    expect(track).toHaveAttribute('data-activated', '')
    expect(track.style.getPropertyValue('--_progress')).toBe('1')
    expect(handle).toBeDisabled()
    expect(screen.queryByRole('status', { hidden: true })).not.toBeInTheDocument()

    act(() => {
      vi.advanceTimersByTime(1600)
    })

    expect(track).not.toHaveAttribute('data-activated')
    expect(track.style.getPropertyValue('--_progress')).toBe('0')
  })

  it('supports variants, sizes, tones, classes, and custom labels', () => {
    const { container } = render(
      <SwipeButton
        aria-label="Pay 20 dollars"
        className="custom"
        size="large"
        tone="success"
        variant="danger"
      >
        Slide to pay
      </SwipeButton>,
    )

    const track = container.querySelector('.m4x-swipe-button')
    expect(track).toHaveClass('m4x-swipe-button--danger', 'm4x-swipe-button--large', 'custom')
    expect(track).toHaveAttribute('data-tone', 'success')
    expect(screen.getByRole('button', { name: 'Pay 20 dollars' })).toBeInTheDocument()
  })

  it('supports a custom icon', () => {
    render(<SwipeButton icon={<span data-testid="icon">→</span>}>Slide to pay</SwipeButton>)

    expect(screen.getByTestId('icon')).toBeInTheDocument()
  })

  it('confirms when the handle is clicked', async () => {
    const user = userEvent.setup()
    const onConfirm = vi.fn()

    render(<SwipeButton onConfirm={onConfirm}>Slide to pay</SwipeButton>)

    await user.click(screen.getByRole('button', { name: 'Slide to pay' }))

    expect(onConfirm).toHaveBeenCalledOnce()
  })

  it.each(['{Enter}', ' '])('confirms from the keyboard with %s', async (key) => {
    const user = userEvent.setup()
    const onConfirm = vi.fn()

    render(<SwipeButton onConfirm={onConfirm}>Slide to pay</SwipeButton>)

    const handle = screen.getByRole('button', { name: 'Slide to pay' })
    handle.focus()
    await user.keyboard(key)

    expect(onConfirm).toHaveBeenCalledOnce()
  })

  it('confirms when dragged past the threshold', async () => {
    const onConfirm = vi.fn()
    const { container } = render(<SwipeButton onConfirm={onConfirm}>Slide to pay</SwipeButton>)
    const { track, handle } = place(container)

    fireEvent.pointerDown(handle, {
      button: 0,
      clientX: 100,
      clientY: 10,
      isPrimary: true,
      pointerId: 1,
    })
    fireEvent.pointerMove(window, { clientX: 400, clientY: 10, pointerId: 1 })

    expect(track).toHaveAttribute('data-dragging', '')
    expect(Number(track.style.getPropertyValue('--_progress'))).toBe(1)

    fireEvent.pointerUp(window, { clientX: 400, clientY: 10, pointerId: 1 })

    expect(onConfirm).toHaveBeenCalledOnce()
    expect(track).toHaveAttribute('data-activated', '')
    expect(track).not.toHaveAttribute('data-dragging')
    await waitFor(
      () => {
        expect(track.style.getPropertyValue('--_progress')).toBe('0')
      },
      { timeout: 2500 },
    )
  })

  it('returns the handle and does not confirm below the threshold', () => {
    const onConfirm = vi.fn()
    const { container } = render(<SwipeButton onConfirm={onConfirm}>Slide to pay</SwipeButton>)
    const { track, handle } = place(container)

    fireEvent.pointerDown(handle, {
      button: 0,
      clientX: 100,
      clientY: 10,
      isPrimary: true,
      pointerId: 1,
    })
    fireEvent.pointerMove(window, { clientX: 200, clientY: 10, pointerId: 1 })
    expect(Number(track.style.getPropertyValue('--_progress'))).toBeCloseTo(100 / 264)
    fireEvent.pointerUp(window, { clientX: 200, clientY: 10, pointerId: 1 })

    expect(onConfirm).not.toHaveBeenCalled()
    expect(track).not.toHaveAttribute('data-dragging')
    expect(track.style.getPropertyValue('--_progress')).toBe('0')
  })

  it('cancels a drag with Escape', () => {
    const onConfirm = vi.fn()
    const { container } = render(<SwipeButton onConfirm={onConfirm}>Slide to pay</SwipeButton>)
    const { track, handle } = place(container)

    fireEvent.pointerDown(handle, {
      button: 0,
      clientX: 100,
      clientY: 10,
      isPrimary: true,
      pointerId: 1,
    })
    fireEvent.pointerMove(window, { clientX: 300, clientY: 10, pointerId: 1 })
    fireEvent.keyDown(window, { key: 'Escape' })

    expect(onConfirm).not.toHaveBeenCalled()
    expect(track).not.toHaveAttribute('data-dragging')
    expect(track.style.getPropertyValue('--_progress')).toBe('0')
  })

  it('confirms in RTL by dragging the other way', () => {
    const onConfirm = vi.fn()
    const { container } = render(
      <div dir="rtl">
        <SwipeButton onConfirm={onConfirm}>Slide to pay</SwipeButton>
      </div>,
    )
    const { track, handle } = place(container, true)

    fireEvent.pointerDown(handle, {
      button: 0,
      clientX: 100,
      clientY: 10,
      isPrimary: true,
      pointerId: 1,
    })
    fireEvent.pointerMove(window, { clientX: -150, clientY: 10, pointerId: 1 })
    fireEvent.pointerUp(window, { clientX: -150, clientY: 10, pointerId: 1 })

    expect(onConfirm).toHaveBeenCalledOnce()
    expect(track).toHaveAttribute('data-activated', '')
  })

  it('shows a spinner at the end and blocks interaction while loading', async () => {
    const user = userEvent.setup()
    const onConfirm = vi.fn()
    const { container, rerender } = render(
      <SwipeButton loading onConfirm={onConfirm}>
        Slide to pay
      </SwipeButton>,
    )
    const track = trackOf(container)
    const handle = screen.getByRole('button', { name: 'Slide to pay' })

    expect(track).toHaveAttribute('data-loading', '')
    expect(track.style.getPropertyValue('--_progress')).toBe('1')
    expect(handle).toBeDisabled()
    expect(handle).toHaveAttribute('aria-busy', 'true')
    expect(screen.getByRole('status', { hidden: true })).toBeInTheDocument()

    await user.click(handle)
    expect(onConfirm).not.toHaveBeenCalled()

    rerender(<SwipeButton onConfirm={onConfirm}>Slide to pay</SwipeButton>)

    expect(track.style.getPropertyValue('--_progress')).toBe('0')
    expect(handle).toBeEnabled()
    expect(handle).not.toHaveAttribute('aria-busy')
  })

  it('keeps the handle at the end while a confirmed action loads, then returns it', async () => {
    const user = userEvent.setup()

    function Harness() {
      const [loading, setLoading] = useState(false)

      return (
        <>
          <SwipeButton
            loading={loading}
            onConfirm={() => {
              setLoading(true)
            }}
          >
            Slide to pay
          </SwipeButton>
          <button
            type="button"
            onClick={() => {
              setLoading(false)
            }}
          >
            Done
          </button>
        </>
      )
    }

    const { container } = render(<Harness />)
    const track = trackOf(container)
    const handle = screen.getByRole('button', { name: 'Slide to pay' })

    await user.click(handle)
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0))
    })

    expect(handle).toBeDisabled()
    expect(handle).toHaveAttribute('aria-busy', 'true')
    expect(track.style.getPropertyValue('--_progress')).toBe('1')

    await user.click(screen.getByRole('button', { name: 'Done' }))

    expect(handle).toBeEnabled()
    expect(track.style.getPropertyValue('--_progress')).toBe('0')
  })

  it('does not confirm or drag when disabled', async () => {
    const user = userEvent.setup()
    const onConfirm = vi.fn()
    const { container } = render(
      <SwipeButton disabled onConfirm={onConfirm}>
        Slide to pay
      </SwipeButton>,
    )
    const track = trackOf(container)
    const handle = screen.getByRole('button', { name: 'Slide to pay' })

    expect(track).toHaveAttribute('data-disabled', '')
    expect(handle).toBeDisabled()

    await user.click(handle)
    fireEvent.pointerDown(handle, {
      button: 0,
      clientX: 100,
      clientY: 10,
      isPrimary: true,
      pointerId: 1,
    })
    fireEvent.pointerMove(window, { clientX: 350, clientY: 10, pointerId: 1 })
    fireEvent.pointerUp(window, { clientX: 350, clientY: 10, pointerId: 1 })

    expect(onConfirm).not.toHaveBeenCalled()
    expect(track).not.toHaveAttribute('data-dragging')
  })

  it('is exported from the package entry point', () => {
    expect(PublicSwipeButton).toBe(SwipeButton)
  })
})
