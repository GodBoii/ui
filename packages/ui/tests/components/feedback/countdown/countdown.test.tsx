import { act, render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { Countdown } from '../../../../source/components/feedback/countdown/index.js'

function values(container: HTMLElement): string[] {
  return Array.from(
    container.querySelectorAll<HTMLElement>('.m4x-countdown__value .m4x-number-flow__sr-only'),
    (node) => node.textContent,
  )
}

function labels(container: HTMLElement): string[] {
  return Array.from(
    container.querySelectorAll<HTMLElement>('.m4x-countdown__unit-label'),
    (node) => node.textContent,
  )
}

describe('Countdown', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-01-01T00:00:00.000Z'))
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('counts down each second and pads every value', () => {
    const total = (86_400 + 2 * 3_600 + 3 * 60 + 4) * 1000
    const { container } = render(<Countdown to={Date.now() + total} showDays />)

    expect(container.querySelector('.m4x-countdown__value')).toHaveClass('m4x-number-flow')
    expect(values(container)).toEqual(['01', '02', '03', '04'])
    expect(labels(container)).toEqual(['days', 'hours', 'min', 'sec'])

    act(() => {
      vi.advanceTimersByTime(1000)
    })
    expect(values(container)).toEqual(['01', '02', '03', '03'])

    act(() => {
      vi.advanceTimersByTime(64_000)
    })
    expect(values(container)).toEqual(['01', '02', '01', '59'])
  })

  it('counts all remaining hours when days are hidden', () => {
    const total = (2 * 86_400 + 3 * 3_600 + 4 * 60 + 5) * 1000
    const { container } = render(<Countdown to={Date.now() + total} />)

    expect(values(container)).toEqual(['51', '04', '05'])
    expect(labels(container)).toEqual(['hours', 'min', 'sec'])
  })

  it('calls onComplete once when it reaches zero and stops ticking', () => {
    const onComplete = vi.fn()
    const { container } = render(<Countdown to={Date.now() + 2000} onComplete={onComplete} />)

    expect(onComplete).not.toHaveBeenCalled()

    act(() => {
      vi.advanceTimersByTime(1999)
    })
    expect(values(container)).toEqual(['00', '00', '01'])
    expect(onComplete).not.toHaveBeenCalled()

    act(() => {
      vi.advanceTimersByTime(1)
    })
    expect(values(container)).toEqual(['00', '00', '00'])
    expect(onComplete).toHaveBeenCalledOnce()
    expect(vi.getTimerCount()).toBe(0)

    act(() => {
      vi.advanceTimersByTime(10_000)
    })
    expect(onComplete).toHaveBeenCalledOnce()
  })

  it('renders zero for an invalid target without completing', () => {
    const onComplete = vi.fn()
    const first = render(<Countdown to={Number.NaN} onComplete={onComplete} />)

    expect(values(first.container)).toEqual(['00', '00', '00'])
    expect(onComplete).not.toHaveBeenCalled()
    expect(vi.getTimerCount()).toBe(0)

    first.unmount()
    const second = render(<Countdown to={new Date('invalid')} onComplete={onComplete} />)
    expect(values(second.container)).toEqual(['00', '00', '00'])
    expect(onComplete).not.toHaveBeenCalled()
  })

  it('renders zero and completes for a target in the past', () => {
    const onComplete = vi.fn()
    const { container } = render(
      <Countdown to={Date.now() - 5000} showDays onComplete={onComplete} />,
    )

    expect(values(container)).toEqual(['00', '00', '00', '00'])
    expect(onComplete).toHaveBeenCalledOnce()
    expect(vi.getTimerCount()).toBe(0)
  })

  it('accepts a Date and handles a new target before and after completion', () => {
    const onComplete = vi.fn()
    const { container, rerender } = render(
      <Countdown to={new Date(Date.now() + 3000)} onComplete={onComplete} />,
    )

    expect(values(container)).toEqual(['00', '00', '03'])

    act(() => {
      vi.advanceTimersByTime(1000)
    })
    expect(values(container)).toEqual(['00', '00', '02'])

    rerender(<Countdown to={Date.now() + 5000} onComplete={onComplete} />)
    expect(values(container)).toEqual(['00', '00', '05'])

    act(() => {
      vi.advanceTimersByTime(5000)
    })
    expect(values(container)).toEqual(['00', '00', '00'])
    expect(onComplete).toHaveBeenCalledOnce()

    rerender(<Countdown to={Date.now() + 2000} onComplete={onComplete} />)
    expect(values(container)).toEqual(['00', '00', '02'])

    act(() => {
      vi.advanceTimersByTime(2000)
    })
    expect(values(container)).toEqual(['00', '00', '00'])
    expect(onComplete).toHaveBeenCalledTimes(2)
  })

  it('uses the default accessible name, visible label, and aria-label', () => {
    const { rerender } = render(<Countdown to={Date.now() + 1000} />)
    expect(screen.getByRole('timer', { name: 'Time remaining' })).toBeInTheDocument()

    rerender(<Countdown to={Date.now() + 1000} label="Offer ends in" />)
    expect(screen.getByRole('timer', { name: 'Offer ends in' })).toBeInTheDocument()
    expect(screen.getByText('Offer ends in')).toBeInTheDocument()

    rerender(<Countdown to={Date.now() + 1000} label="Offer ends in" aria-label="Offer timer" />)
    expect(screen.getByRole('timer', { name: 'Offer timer' })).toBeInTheDocument()
  })

  it.each(['small', 'medium', 'large'] as const)('supports the %s size', (size) => {
    render(<Countdown aria-label="Deadline" size={size} to={Date.now() + 1000} />)

    expect(screen.getByRole('timer', { name: 'Deadline' })).toHaveClass(`m4x-countdown--${size}`)
  })

  it('forwards its ref, custom class, and div attributes', () => {
    const ref = createRef<HTMLDivElement>()
    render(
      <Countdown
        ref={ref}
        aria-label="Deadline"
        className="custom-countdown"
        id="offer-timer"
        to={Date.now() + 1000}
      />,
    )

    const timer = screen.getByRole('timer', { name: 'Deadline' })
    expect(ref.current).toBe(timer)
    expect(timer).toHaveClass('m4x-countdown', 'm4x-countdown--medium', 'custom-countdown')
    expect(timer).toHaveAttribute('id', 'offer-timer')
  })

  it('clears its interval on unmount', () => {
    const onComplete = vi.fn()
    const { unmount } = render(<Countdown to={Date.now() + 5000} onComplete={onComplete} />)

    expect(vi.getTimerCount()).toBe(1)
    unmount()
    expect(vi.getTimerCount()).toBe(0)

    act(() => {
      vi.advanceTimersByTime(10_000)
    })
    expect(onComplete).not.toHaveBeenCalled()
  })
})
