import { readFileSync } from 'node:fs'
import path from 'node:path'

import { act, createEvent, fireEvent, render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import {
  HoldButton,
  HoldButton as PublicHoldButton,
} from '../../../../source/components/actions/hold-button/index.js'

afterEach(() => {
  vi.useRealTimers()
})

function advance(ms: number) {
  act(() => {
    vi.advanceTimersByTime(ms)
  })
}

describe('HoldButton', () => {
  it('renders a native button with its default look, name, and hidden progress layer', () => {
    render(<HoldButton>Hold to delete</HoldButton>)

    const button = screen.getByRole('button', { name: 'Hold to delete' })
    const progress = button.querySelector('.m4x-hold-button__progress')

    expect(button).toHaveAttribute('type', 'button')
    expect(button).toHaveClass(
      'm4x-hold-button',
      'm4x-button',
      'm4x-button--primary',
      'm4x-button--medium',
    )
    expect(button).not.toHaveAttribute('data-holding')
    expect(progress).toHaveAttribute('aria-hidden', 'true')
  })

  it('supports variants, sizes, custom classes, accessible labels, and native attributes', () => {
    render(
      <HoldButton
        aria-label="Delete project"
        className="custom-hold"
        name="confirm"
        size="large"
        value="yes"
        variant="danger"
      >
        Delete
      </HoldButton>,
    )

    const button = screen.getByRole('button', { name: 'Delete project' })

    expect(button).toHaveClass(
      'm4x-hold-button',
      'm4x-button--danger',
      'm4x-button--large',
      'custom-hold',
    )
    expect(button).toHaveAttribute('name', 'confirm')
    expect(button).toHaveAttribute('value', 'yes')
    expect(button).toHaveTextContent('Delete')
  })

  it('confirms after a pointer hold reaches the duration and then resets', () => {
    vi.useFakeTimers()
    const onConfirm = vi.fn()
    render(<HoldButton onConfirm={onConfirm}>Hold to delete</HoldButton>)

    const button = screen.getByRole('button', { name: 'Hold to delete' })

    expect(button.style.getPropertyValue('--_duration')).toBe('800ms')

    fireEvent.pointerDown(button, { button: 0 })
    expect(button).toHaveAttribute('data-holding', '')

    advance(799)
    expect(onConfirm).not.toHaveBeenCalled()
    expect(button).toHaveAttribute('data-holding', '')

    advance(1)
    expect(onConfirm).toHaveBeenCalledOnce()
    expect(button).not.toHaveAttribute('data-holding')
  })

  it('suppresses the click that follows a completed hold', () => {
    vi.useFakeTimers()
    const onConfirm = vi.fn()
    const onClick = vi.fn()
    render(
      <HoldButton onClick={onClick} onConfirm={onConfirm}>
        Hold to delete
      </HoldButton>,
    )

    const button = screen.getByRole('button', { name: 'Hold to delete' })

    fireEvent.pointerDown(button, { button: 0 })
    advance(800)
    fireEvent.pointerUp(button, { button: 0 })
    fireEvent.click(button)

    expect(onConfirm).toHaveBeenCalledOnce()
    expect(onClick).not.toHaveBeenCalled()
  })

  it('forwards clicks that are not produced by a hold', () => {
    const onClick = vi.fn()
    render(<HoldButton onClick={onClick}>Hold to delete</HoldButton>)

    fireEvent.click(screen.getByRole('button', { name: 'Hold to delete' }))

    expect(onClick).toHaveBeenCalledOnce()
  })

  it('confirms on an activation click with no pointer detail', () => {
    const onConfirm = vi.fn()
    render(<HoldButton onConfirm={onConfirm}>Hold to delete</HoldButton>)

    fireEvent.click(screen.getByRole('button', { name: 'Hold to delete' }))

    expect(onConfirm).toHaveBeenCalledOnce()
  })

  it('cancels a hold when the window loses focus or the pointer leaves the button', () => {
    vi.useFakeTimers()
    const onConfirm = vi.fn()
    render(<HoldButton onConfirm={onConfirm}>Hold to delete</HoldButton>)

    const button = screen.getByRole('button', { name: 'Hold to delete' })
    button.getBoundingClientRect = () => new DOMRect(0, 0, 100, 40)

    fireEvent.pointerDown(button, { button: 0 })
    act(() => {
      window.dispatchEvent(new Event('blur'))
    })
    expect(button).not.toHaveAttribute('data-holding')

    fireEvent.pointerDown(button, { button: 0 })
    fireEvent.pointerMove(button, { clientX: 150, clientY: 20, pointerId: 1 })
    expect(button).not.toHaveAttribute('data-holding')

    advance(1000)
    expect(onConfirm).not.toHaveBeenCalled()
  })

  it('cancels when the pointer is released early', () => {
    vi.useFakeTimers()
    const onConfirm = vi.fn()
    render(<HoldButton onConfirm={onConfirm}>Hold to delete</HoldButton>)

    const button = screen.getByRole('button', { name: 'Hold to delete' })

    fireEvent.pointerDown(button, { button: 0 })
    advance(400)
    fireEvent.pointerUp(button, { button: 0 })

    expect(button).not.toHaveAttribute('data-holding')

    advance(1000)
    expect(onConfirm).not.toHaveBeenCalled()
  })

  it('cancels when the pointer leaves or is canceled', () => {
    vi.useFakeTimers()
    const onConfirm = vi.fn()
    render(<HoldButton onConfirm={onConfirm}>Hold to delete</HoldButton>)

    const button = screen.getByRole('button', { name: 'Hold to delete' })

    fireEvent.pointerDown(button, { button: 0 })
    fireEvent.pointerLeave(button)
    expect(button).not.toHaveAttribute('data-holding')

    fireEvent.pointerDown(button, { button: 0 })
    fireEvent.pointerCancel(button)
    expect(button).not.toHaveAttribute('data-holding')

    advance(1000)
    expect(onConfirm).not.toHaveBeenCalled()
  })

  it('ignores non-primary pointer buttons', () => {
    vi.useFakeTimers()
    const onConfirm = vi.fn()
    render(<HoldButton onConfirm={onConfirm}>Hold to delete</HoldButton>)

    const button = screen.getByRole('button', { name: 'Hold to delete' })

    fireEvent.pointerDown(button, { button: 2 })

    expect(button).not.toHaveAttribute('data-holding')

    advance(1000)
    expect(onConfirm).not.toHaveBeenCalled()
  })

  it('cancels a hold with Escape', () => {
    vi.useFakeTimers()
    const onConfirm = vi.fn()
    render(<HoldButton onConfirm={onConfirm}>Hold to delete</HoldButton>)

    const button = screen.getByRole('button', { name: 'Hold to delete' })

    fireEvent.pointerDown(button, { button: 0 })
    advance(400)
    fireEvent.keyDown(window, { key: 'Escape' })

    expect(button).not.toHaveAttribute('data-holding')

    advance(1000)
    expect(onConfirm).not.toHaveBeenCalled()
  })

  it('cancels the hold and blocks the context menu while holding', () => {
    vi.useFakeTimers()
    const onConfirm = vi.fn()
    render(<HoldButton onConfirm={onConfirm}>Hold to delete</HoldButton>)

    const button = screen.getByRole('button', { name: 'Hold to delete' })
    const contextMenu = createEvent.contextMenu(button)

    fireEvent.pointerDown(button, { button: 0 })
    fireEvent(button, contextMenu)

    expect(contextMenu.defaultPrevented).toBe(true)
    expect(button).not.toHaveAttribute('data-holding')

    advance(1000)
    expect(onConfirm).not.toHaveBeenCalled()
  })

  it.each([' ', 'Enter'] as const)('confirms after holding %s on the keyboard', (key) => {
    vi.useFakeTimers()
    const onConfirm = vi.fn()
    render(<HoldButton onConfirm={onConfirm}>Hold to delete</HoldButton>)

    const button = screen.getByRole('button', { name: 'Hold to delete' })
    button.focus()
    fireEvent.keyDown(button, { key })

    expect(button).toHaveAttribute('data-holding', '')

    advance(400)
    expect(onConfirm).not.toHaveBeenCalled()

    advance(400)
    expect(onConfirm).toHaveBeenCalledOnce()
    expect(button).not.toHaveAttribute('data-holding')

    fireEvent.keyUp(button, { key })
  })

  it('cancels a keyboard hold on key up', () => {
    vi.useFakeTimers()
    const onConfirm = vi.fn()
    render(<HoldButton onConfirm={onConfirm}>Hold to delete</HoldButton>)

    const button = screen.getByRole('button', { name: 'Hold to delete' })
    button.focus()
    fireEvent.keyDown(button, { key: ' ' })
    advance(400)
    fireEvent.keyUp(button, { key: ' ' })

    expect(button).not.toHaveAttribute('data-holding')

    advance(1000)
    expect(onConfirm).not.toHaveBeenCalled()
  })

  it('cancels a keyboard hold on blur', () => {
    vi.useFakeTimers()
    const onConfirm = vi.fn()
    render(<HoldButton onConfirm={onConfirm}>Hold to delete</HoldButton>)

    const button = screen.getByRole('button', { name: 'Hold to delete' })
    button.focus()
    fireEvent.keyDown(button, { key: 'Enter' })
    advance(400)
    fireEvent.blur(button)

    expect(button).not.toHaveAttribute('data-holding')

    advance(1000)
    expect(onConfirm).not.toHaveBeenCalled()
  })

  it('ignores repeated keydown events after a hold confirms', () => {
    vi.useFakeTimers()
    const onConfirm = vi.fn()
    render(<HoldButton onConfirm={onConfirm}>Hold to delete</HoldButton>)

    const button = screen.getByRole('button', { name: 'Hold to delete' })
    button.focus()
    fireEvent.keyDown(button, { key: 'Enter' })
    advance(800)

    expect(onConfirm).toHaveBeenCalledOnce()

    fireEvent.keyDown(button, { key: 'Enter', repeat: true })
    expect(button).not.toHaveAttribute('data-holding')

    advance(800)
    expect(onConfirm).toHaveBeenCalledOnce()
  })

  it('confirms after a custom duration', () => {
    vi.useFakeTimers()
    const onConfirm = vi.fn()
    render(
      <HoldButton duration={1500} onConfirm={onConfirm}>
        Hold to pay
      </HoldButton>,
    )

    const button = screen.getByRole('button', { name: 'Hold to pay' })

    expect(button.style.getPropertyValue('--_duration')).toBe('1500ms')

    fireEvent.pointerDown(button, { button: 0 })
    advance(1499)
    expect(onConfirm).not.toHaveBeenCalled()

    advance(1)
    expect(onConfirm).toHaveBeenCalledOnce()
  })

  it('blocks pointer and keyboard holds when disabled', () => {
    vi.useFakeTimers()
    const onConfirm = vi.fn()
    render(
      <HoldButton disabled onConfirm={onConfirm}>
        Hold to delete
      </HoldButton>,
    )

    const button = screen.getByRole('button', { name: 'Hold to delete' })

    expect(button).toBeDisabled()

    fireEvent.pointerDown(button, { button: 0 })
    fireEvent.keyDown(button, { key: 'Enter' })

    expect(button).not.toHaveAttribute('data-holding')

    advance(1000)
    expect(onConfirm).not.toHaveBeenCalled()
  })

  it('cancels a hold in progress when disabled', () => {
    vi.useFakeTimers()
    const onConfirm = vi.fn()
    const { rerender } = render(<HoldButton onConfirm={onConfirm}>Hold to delete</HoldButton>)

    const button = screen.getByRole('button', { name: 'Hold to delete' })

    fireEvent.pointerDown(button, { button: 0 })
    expect(button).toHaveAttribute('data-holding', '')

    rerender(
      <HoldButton disabled onConfirm={onConfirm}>
        Hold to delete
      </HoldButton>,
    )

    expect(button).not.toHaveAttribute('data-holding')

    advance(1000)
    expect(onConfirm).not.toHaveBeenCalled()
  })

  it('keeps a stepped progress indicator for reduced motion', () => {
    const styles = readFileSync(
      path.join(
        import.meta.dirname,
        '../../../../source/components/actions/hold-button/hold-button.css',
      ),
      'utf8',
    )

    expect(styles).toMatch(/prefers-reduced-motion: reduce[\s\S]*steps\(4, end\)/)
  })
})

describe('HoldButton ref', () => {
  it('reaches the button element', () => {
    const ref = createRef<HTMLButtonElement>()
    render(<HoldButton ref={ref}>Hold to delete</HoldButton>)

    expect(ref.current).toBe(screen.getByRole('button', { name: 'Hold to delete' }))
  })

  it('is exported from the package entry point', () => {
    expect(PublicHoldButton).toBe(HoldButton)
  })
})
