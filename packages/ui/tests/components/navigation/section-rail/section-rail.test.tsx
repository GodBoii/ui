import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import { SectionRail } from '../../../../source/components/navigation/section-rail/index.js'

const items = [
  { id: 'one', label: 'Intro', description: 'First section', meta: '10:00 AM' },
  { id: 'two', label: 'Setup', description: 'Second section', meta: '10:02 AM' },
  { id: 'three', label: 'Summary', description: 'Third section', meta: '10:05 AM' },
]

describe('SectionRail', () => {
  it('renders a dot button for each item and marks the first item active by default', () => {
    render(<SectionRail items={items} />)

    const buttons = screen.getAllByRole('button')
    expect(buttons).toHaveLength(3)
    expect(buttons[0]).toHaveAttribute('aria-current', 'true')
    expect(buttons[1]).not.toHaveAttribute('aria-current')
  })

  it('calls onSelect and updates active state when clicking a dot', () => {
    const onSelect = vi.fn()
    render(<SectionRail items={items} onSelect={onSelect} />)

    const second = screen.getByRole('button', { name: 'Setup' })
    fireEvent.click(second)

    expect(onSelect).toHaveBeenCalledWith(items[1], 1)
    expect(second).toHaveAttribute('aria-current', 'true')
  })

  it('shows the preview card on hover/focus with count and meta', () => {
    render(<SectionRail items={items} />)

    const second = screen.getByRole('button', { name: 'Setup' })
    fireEvent.mouseEnter(second)

    expect(screen.getByText('Setup')).toBeInTheDocument()
    expect(screen.getByText('Second section')).toBeInTheDocument()
    expect(screen.getByText('2 of 3')).toBeInTheDocument()
    expect(screen.getByText('10:02 AM')).toBeInTheDocument()
  })

  it('supports keyboard navigation with ArrowDown, ArrowUp, Home, and End', () => {
    render(<SectionRail items={items} />)

    const [first, second, third] = screen.getAllByRole('button')
    if (!first || !second || !third) {
      throw new Error('Expected 3 section buttons')
    }

    first.focus()

    fireEvent.keyDown(first, { key: 'ArrowDown' })
    expect(second).toHaveFocus()

    fireEvent.keyDown(second, { key: 'End' })
    expect(third).toHaveFocus()

    fireEvent.keyDown(third, { key: 'Home' })
    expect(first).toHaveFocus()

    fireEvent.keyDown(first, { key: 'ArrowUp' })
    expect(third).toHaveFocus()
  })
})
