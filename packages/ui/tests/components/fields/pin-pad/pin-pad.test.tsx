import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef, useState } from 'react'
import { describe, expect, it, vi } from 'vitest'

import { PinPad } from '../../../../source/components/fields/pin-pad/index.js'

function getSlots(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>('.m4x-pin-pad__slot'))
}

function chars(container: HTMLElement): string[] {
  return getSlots(container).map((slot) =>
    slot.hasAttribute('data-filled') ? (slot.getAttribute('data-char') ?? '') : '',
  )
}

describe('PinPad', () => {
  it('renders a named group with four slots and all keys', () => {
    const { container } = render(<PinPad label="Enter PIN" />)

    expect(screen.getByRole('group', { name: 'Enter PIN' })).toBeInTheDocument()
    expect(getSlots(container)).toHaveLength(4)
    expect(screen.getAllByRole('button')).toHaveLength(12)
    expect(screen.getByRole('button', { name: '0' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Delete digit' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Backspace' })).toBeDisabled()
  })

  it('enters digits with the keys and reports the value as it grows', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    const { container } = render(<PinPad label="Enter PIN" onValueChange={onValueChange} />)

    await user.click(screen.getByRole('button', { name: '1' }))
    await user.click(screen.getByRole('button', { name: '2' }))
    await user.click(screen.getByRole('button', { name: '3' }))

    expect(onValueChange).toHaveBeenLastCalledWith('123')
    expect(chars(container)).toEqual(['•', '•', '•', ''])
  })

  it('shows visible digits when masking is off', () => {
    const { container } = render(<PinPad label="Enter PIN" mask={false} defaultValue="12" />)

    expect(chars(container)).toEqual(['1', '2', '', ''])
  })

  it('removes digits one by one with backspace and the delete key', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    const { container } = render(
      <PinPad label="Enter PIN" mask={false} onValueChange={onValueChange} />,
    )

    await user.click(screen.getByRole('button', { name: '1' }))
    await user.click(screen.getByRole('button', { name: '2' }))
    await user.click(screen.getByRole('button', { name: '3' }))
    await user.click(screen.getByRole('button', { name: 'Backspace' }))

    expect(chars(container)).toEqual(['1', '2', '', ''])
    expect(getSlots(container)[2]).toHaveAttribute('data-char', '3')
    expect(getSlots(container)[2]).not.toHaveAttribute('data-filled')
    expect(onValueChange).toHaveBeenLastCalledWith('12')

    await user.click(screen.getByRole('button', { name: 'Delete digit' }))

    expect(chars(container)).toEqual(['1', '', '', ''])
    expect(onValueChange).toHaveBeenLastCalledWith('1')
  })

  it('stops at the code length', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    const { container } = render(
      <PinPad label="Enter PIN" length={3} mask={false} onValueChange={onValueChange} />,
    )

    await user.click(screen.getByRole('button', { name: '1' }))
    await user.click(screen.getByRole('button', { name: '2' }))
    await user.click(screen.getByRole('button', { name: '3' }))

    expect(screen.getByRole('button', { name: '4' })).toBeDisabled()
    expect(chars(container)).toEqual(['1', '2', '3'])
    expect(onValueChange).toHaveBeenLastCalledWith('123')
  })

  it('calls onComplete once when the code is complete', async () => {
    const user = userEvent.setup()
    const onComplete = vi.fn()
    const rerenderCallback = vi.fn()
    const { rerender } = render(<PinPad label="Enter PIN" length={3} onComplete={onComplete} />)

    await user.click(screen.getByRole('button', { name: '1' }))
    await user.click(screen.getByRole('button', { name: '2' }))
    await user.click(screen.getByRole('button', { name: '3' }))

    expect(onComplete).toHaveBeenCalledTimes(1)
    expect(onComplete).toHaveBeenCalledWith('123')

    rerender(<PinPad label="Enter PIN" length={3} onComplete={rerenderCallback} />)

    expect(onComplete).toHaveBeenCalledTimes(1)
    expect(rerenderCallback).not.toHaveBeenCalled()
  })

  it('announces completion in a polite status and hides the slots', async () => {
    const user = userEvent.setup()
    const { container } = render(<PinPad label="Enter PIN" length={2} />)

    expect(container.querySelector('.m4x-pin-pad__slots')).toHaveAttribute('aria-hidden', 'true')
    expect(screen.getByRole('status')).toHaveTextContent('')

    await user.click(screen.getByRole('button', { name: '1' }))
    expect(screen.getByRole('status')).toHaveTextContent('1 of 2 digits entered')
    await user.click(screen.getByRole('button', { name: '2' }))

    expect(screen.getByRole('status')).toHaveTextContent('Code complete')
  })

  it('supports a controlled value', async () => {
    const user = userEvent.setup()

    function Controlled() {
      const [value, setValue] = useState('12')

      return <PinPad label="Enter PIN" mask={false} value={value} onValueChange={setValue} />
    }

    const { container } = render(<Controlled />)

    await user.click(screen.getByRole('button', { name: '3' }))

    expect(chars(container)).toEqual(['1', '2', '3', ''])
  })

  it('keeps a controlled value until the parent changes it', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    const { container } = render(
      <PinPad label="Enter PIN" mask={false} value="12" onValueChange={onValueChange} />,
    )

    await user.click(screen.getByRole('button', { name: '3' }))

    expect(onValueChange).toHaveBeenCalledWith('123')
    expect(chars(container)).toEqual(['1', '2', '', ''])
  })

  it('supports an uncontrolled default value', async () => {
    const user = userEvent.setup()
    const { container } = render(<PinPad label="Enter PIN" mask={false} defaultValue="12" />)

    await user.click(screen.getByRole('button', { name: '3' }))

    expect(chars(container)).toEqual(['1', '2', '3', ''])
  })

  it('does not accept input when disabled', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    const { container } = render(
      <PinPad
        label="Enter PIN"
        mask={false}
        defaultValue="12"
        disabled
        onValueChange={onValueChange}
      />,
    )

    for (const button of screen.getAllByRole('button')) {
      expect(button).toBeDisabled()
    }

    await user.click(screen.getByRole('button', { name: '3' }))
    fireEvent.keyDown(screen.getByRole('group', { name: 'Enter PIN' }), { key: '4' })

    expect(onValueChange).not.toHaveBeenCalled()
    expect(chars(container)).toEqual(['1', '2', '', ''])
  })

  it('activates keys with Enter and Space and accepts digit and Backspace keys', async () => {
    const user = userEvent.setup()
    const { container } = render(<PinPad label="Enter PIN" mask={false} />)

    screen.getByRole('button', { name: '1' }).focus()
    await user.keyboard('{Enter}')
    screen.getByRole('button', { name: '2' }).focus()
    await user.keyboard(' ')

    expect(chars(container)).toEqual(['1', '2', '', ''])

    await user.keyboard('3')
    expect(chars(container)).toEqual(['1', '2', '3', ''])

    await user.keyboard('{Backspace}')
    expect(chars(container)).toEqual(['1', '2', '', ''])
  })

  it('takes aria-label when there is no visible label', () => {
    render(<PinPad aria-label="Card PIN" />)

    expect(screen.getByRole('group', { name: 'Card PIN' })).toBeInTheDocument()
  })

  it('forwards its ref, className, and attributes to the outer element', () => {
    const ref = createRef<HTMLDivElement>()
    render(
      <PinPad ref={ref} label="Enter PIN" className="custom-pad" data-testid="pad" id="card-pin" />,
    )

    const pad = screen.getByRole('group', { name: 'Enter PIN' })

    expect(ref.current).toBe(pad)
    expect(pad).toHaveClass('m4x-pin-pad', 'custom-pad')
    expect(pad).toHaveAttribute('id', 'card-pin')
  })

  it('rejects a length that is not a positive integer', () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined)

    expect(() => render(<PinPad label="Enter PIN" length={0} />)).toThrow(RangeError)
  })
})
