import { readFileSync } from 'node:fs'
import path from 'node:path'

import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef, useState } from 'react'
import { describe, expect, it, vi } from 'vitest'

import { Dial, Dial as PublicDial } from '../../../../source/components/selection/dial/index.js'

const dialStylesheet = readFileSync(
  path.join(import.meta.dirname, '../../../../source/components/selection/dial/dial.css'),
  'utf8',
)

function place(container: HTMLElement): HTMLElement {
  const control = container.querySelector<HTMLElement>('.m4x-dial__control')

  if (!control) {
    throw new Error('Expected the dial control to render.')
  }

  control.getBoundingClientRect = () => new DOMRect(0, 0, 100, 100)

  return control
}

describe('Dial', () => {
  it('renders an accessible dial with default bounds and public export', () => {
    render(<PublicDial label="Volume" />)

    const slider = screen.getByRole('slider', { name: 'Volume' })

    expect(slider).toHaveAttribute('aria-valuemin', '0')
    expect(slider).toHaveAttribute('aria-valuemax', '100')
    expect(slider).toHaveAttribute('aria-valuenow', '0')
    expect(slider).toHaveAttribute('aria-valuetext', '0')
    expect(slider).toHaveAttribute('tabindex', '0')
  })

  it('supports uncontrolled values and keyboard changes', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    const onValueCommitted = vi.fn()

    render(
      <Dial
        label="Volume"
        defaultValue={30}
        onValueChange={onValueChange}
        onValueCommitted={onValueCommitted}
        showValue
      />,
    )

    const slider = screen.getByRole('slider', { name: 'Volume' })
    expect(slider).toHaveAttribute('aria-valuenow', '30')
    expect(screen.getByText('30')).toBeInTheDocument()

    await user.tab()
    expect(slider).toHaveFocus()
    await user.keyboard('{ArrowRight}')

    expect(slider).toHaveAttribute('aria-valuenow', '31')
    expect(screen.getByText('31')).toBeInTheDocument()
    expect(onValueChange).toHaveBeenCalledWith(31)
    expect(onValueCommitted).toHaveBeenCalledWith(31)
  })

  it('keeps controlled values in the parent and reports requested changes', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()

    render(<Dial aria-label="Volume" value={40} onValueChange={onValueChange} />)

    const slider = screen.getByRole('slider', { name: 'Volume' })
    await user.tab()
    await user.keyboard('{ArrowRight}')

    expect(slider).toHaveAttribute('aria-valuenow', '40')
    expect(onValueChange).toHaveBeenCalledWith(41)
  })

  it('follows controlled updates from its parent', async () => {
    const user = userEvent.setup()

    function Controlled() {
      const [value, setValue] = useState(10)

      return <Dial aria-label="Volume" value={value} onValueChange={setValue} showValue />
    }

    render(<Controlled />)
    const slider = screen.getByRole('slider', { name: 'Volume' })

    await user.tab()
    await user.keyboard('{ArrowUp}')

    expect(slider).toHaveAttribute('aria-valuenow', '11')
    expect(screen.getByText('11')).toBeInTheDocument()
  })

  it('respects custom bounds, steps, and keyboard boundaries', async () => {
    const user = userEvent.setup()

    render(
      <Dial aria-label="Temperature" defaultValue={16} min={10} max={20} step={2} largeStep={4} />,
    )

    const slider = screen.getByRole('slider', { name: 'Temperature' })
    await user.tab()
    await user.keyboard('{ArrowRight}')
    expect(slider).toHaveAttribute('aria-valuenow', '18')

    await user.keyboard('{ArrowUp}')
    expect(slider).toHaveAttribute('aria-valuenow', '20')

    await user.keyboard('{ArrowDown}')
    expect(slider).toHaveAttribute('aria-valuenow', '18')

    await user.keyboard('{PageUp}')
    expect(slider).toHaveAttribute('aria-valuenow', '20')

    await user.keyboard('{PageDown}')
    expect(slider).toHaveAttribute('aria-valuenow', '16')

    await user.keyboard('{End}')
    expect(slider).toHaveAttribute('aria-valuenow', '20')

    await user.keyboard('{Home}')
    expect(slider).toHaveAttribute('aria-valuenow', '10')

    await user.keyboard('{ArrowLeft}')
    expect(slider).toHaveAttribute('aria-valuenow', '10')
  })

  it('mirrors horizontal arrow keys in right-to-left layouts', async () => {
    const user = userEvent.setup()

    render(
      <div dir="rtl">
        <Dial aria-label="Volume" defaultValue={40} />
      </div>,
    )

    const slider = screen.getByRole('slider', { name: 'Volume' })
    await user.tab()
    await user.keyboard('{ArrowLeft}')
    expect(slider).toHaveAttribute('aria-valuenow', '41')

    await user.keyboard('{ArrowRight}')
    expect(slider).toHaveAttribute('aria-valuenow', '40')

    await user.keyboard('{ArrowUp}')
    expect(slider).toHaveAttribute('aria-valuenow', '41')
  })

  it.each([
    { step: 0.1, initial: 0.2, expected: '0.3' },
    { step: 0.25, initial: 0.25, max: 1, expected: '0.5' },
  ])(
    'supports decimal step $step without floating-point artifacts',
    async ({ step, initial, max = 1, expected }) => {
      const user = userEvent.setup()

      render(<Dial aria-label="Amount" defaultValue={initial} min={0} max={max} step={step} />)

      await user.tab()
      await user.keyboard('{ArrowRight}')

      expect(screen.getByRole('slider', { name: 'Amount' })).toHaveAttribute(
        'aria-valuenow',
        expected,
      )
    },
  )

  it('clamps values to its bounds and snaps them to the step', () => {
    const { rerender, unmount } = render(<Dial aria-label="Volume" defaultValue={150} />)

    const slider = screen.getByRole('slider', { name: 'Volume' })
    expect(slider).toHaveAttribute('aria-valuenow', '100')

    rerender(<Dial aria-label="Volume" value={-20} />)
    expect(slider).toHaveAttribute('aria-valuenow', '0')

    unmount()
    render(<Dial aria-label="Volume" defaultValue={47} step={10} />)
    expect(screen.getByRole('slider', { name: 'Volume' })).toHaveAttribute('aria-valuenow', '50')
  })

  it('associates the visible label, description, and external description', () => {
    render(
      <>
        <span id="additional-help">Additional help</span>
        <Dial
          label="Zoom"
          description="Adjust the page magnification."
          aria-describedby="additional-help"
        />
      </>,
    )

    const slider = screen.getByRole('slider', { name: 'Zoom' })
    const description = screen.getByText('Adjust the page magnification.')

    expect(slider.getAttribute('aria-describedby')).toBe(`additional-help ${description.id}`)
  })

  it('supports aria-label and aria-valuetext without a visible label', () => {
    render(
      <Dial
        aria-label="Playback speed"
        aria-valuetext="Normal"
        value={1}
        min={0.5}
        max={2}
        step={0.5}
      />,
    )

    const slider = screen.getByRole('slider', { name: 'Playback speed' })
    expect(slider).toHaveAttribute('aria-valuetext', 'Normal')
  })

  it('formats displayed and accessible values with formatValue and format', () => {
    const { unmount } = render(
      <Dial
        aria-label="Price"
        defaultValue={20}
        showValue
        formatValue={(value) => `$${String(value)}`}
      />,
    )

    expect(screen.getByText('$20')).toBeInTheDocument()
    expect(screen.getByRole('slider', { name: 'Price' })).toHaveAttribute('aria-valuetext', '$20')

    unmount()
    render(
      <Dial
        aria-label="Opacity"
        locale="en-US"
        min={0}
        max={1}
        step={0.05}
        defaultValue={0.5}
        format={{ style: 'percent' }}
        showValue
      />,
    )

    expect(screen.getByText('50%')).toBeInTheDocument()
    expect(screen.getByRole('slider', { name: 'Opacity' })).toHaveAttribute('aria-valuetext', '50%')
  })

  it('does not respond to input when disabled', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()

    render(
      <Dial
        aria-label="Volume"
        defaultValue={50}
        disabled
        showValue
        onValueChange={onValueChange}
      />,
    )

    const slider = screen.getByRole('slider', { name: 'Volume' })
    expect(slider).toHaveAttribute('aria-disabled', 'true')
    expect(slider).toHaveAttribute('tabindex', '-1')
    expect(screen.getByText('50')).toBeInTheDocument()

    slider.focus()
    await user.keyboard('{ArrowRight}')
    expect(slider).toHaveAttribute('aria-valuenow', '50')
    expect(onValueChange).not.toHaveBeenCalled()
  })

  it('prevents changes when read only and associates an error message', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    const { container } = render(
      <Dial
        label="Volume"
        defaultValue={50}
        readOnly
        required
        error="Volume cannot be changed."
        showValue
        onValueChange={onValueChange}
      />,
    )

    const slider = screen.getByRole('slider', { name: 'Volume' })
    expect(slider).toHaveAttribute('aria-readonly', 'true')
    expect(slider).toHaveAttribute('aria-required', 'true')
    expect(slider).toHaveAttribute('aria-invalid', 'true')
    expect(slider.getAttribute('aria-describedby')).toContain(
      screen.getByText('Volume cannot be changed.').id,
    )

    const control = place(container)
    fireEvent.click(control, { clientX: 50, clientY: 10 })

    slider.focus()
    await user.keyboard('{ArrowRight}')

    expect(slider).toHaveAttribute('aria-valuenow', '50')
    expect(onValueChange).not.toHaveBeenCalled()
  })

  it('submits the current value through its named form control', () => {
    const { container } = render(
      <form aria-label="Preferences">
        <Dial aria-label="Volume" name="volume" defaultValue={30} />
      </form>,
    )

    const form = screen.getByRole('form', { name: 'Preferences' })

    if (!(form instanceof HTMLFormElement)) {
      throw new Error('Expected the named form to render as a form element.')
    }

    expect(new FormData(form).get('volume')).toBe('30')
    expect(container.querySelector('input[type="hidden"]')).toHaveAttribute('name', 'volume')
  })

  it('renders an equal-bound dial as a safe fixed value', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    const { container } = render(
      <Dial
        aria-label="Fixed value"
        min={5}
        max={5}
        defaultValue={8}
        onValueChange={onValueChange}
        showValue
      />,
    )

    const slider = screen.getByRole('slider', { name: 'Fixed value' })
    expect(slider).toHaveAttribute('aria-valuemin', '5')
    expect(slider).toHaveAttribute('aria-valuemax', '5')
    expect(slider).toHaveAttribute('aria-valuenow', '5')
    expect(slider).toHaveAttribute('aria-disabled', 'true')
    expect(slider).toHaveAttribute('tabindex', '-1')
    expect(screen.getByText('5')).toBeInTheDocument()

    fireEvent.click(place(container), { clientX: 50, clientY: 10 })
    slider.focus()
    await user.keyboard('{ArrowRight}')

    expect(slider).toHaveAttribute('aria-valuenow', '5')
    expect(onValueChange).not.toHaveBeenCalled()
  })

  it('draws the indicator with the rendered arc length for its value', () => {
    const { container } = render(<Dial aria-label="Volume" defaultValue={50} />)
    const dial = container.querySelector<HTMLElement>('.m4x-dial')
    const arcLength = (33 * 270 * Math.PI) / 180

    expect(Number.parseFloat(dial?.style.getPropertyValue('--_dial-arc') ?? '')).toBeCloseTo(
      arcLength / 100,
    )
    expect(Number.parseFloat(dial?.style.getPropertyValue('--_dial-fraction') ?? '')).toBeCloseTo(
      0.5,
    )
    expect(dialStylesheet).toMatch(
      /stroke-dasharray:\s*calc\(var\(--_dial-diameter\)\s*\*\s*var\(--_dial-arc\)\)/,
    )
    expect(dialStylesheet).toMatch(
      /stroke-dashoffset:\s*calc\([\s\S]*var\(--_dial-diameter\)\s*\*\s*var\(--_dial-arc\)\s*\*\s*\(1 - var\(--_dial-fraction\)\)/,
    )
  })

  it('snaps End and Home to the same step grid as pointer interaction', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    const onValueCommitted = vi.fn()

    render(
      <Dial
        aria-label="Scale"
        defaultValue={0}
        min={0}
        max={10}
        step={3}
        onValueChange={onValueChange}
        onValueCommitted={onValueCommitted}
      />,
    )

    await user.tab()
    await user.keyboard('{End}')

    expect(screen.getByRole('slider', { name: 'Scale' })).toHaveAttribute('aria-valuenow', '9')
    expect(onValueChange).toHaveBeenLastCalledWith(9)
    expect(onValueCommitted).toHaveBeenLastCalledWith(9)

    await user.keyboard('{Home}')
    expect(screen.getByRole('slider', { name: 'Scale' })).toHaveAttribute('aria-valuenow', '0')
  })

  it('accepts a click after a drag ends outside the dial', async () => {
    const { container } = render(<Dial aria-label="Volume" defaultValue={20} />)
    const control = place(container)

    fireEvent.pointerDown(control, {
      button: 0,
      pointerId: 1,
      isPrimary: true,
      clientX: 50,
      clientY: 30,
    })
    fireEvent.pointerMove(window, { pointerId: 1, clientX: 50, clientY: 10 })
    fireEvent.pointerUp(window, { pointerId: 1, clientX: 200, clientY: 200 })

    await new Promise((resolve) => setTimeout(resolve, 0))
    fireEvent.click(control, { clientX: 50, clientY: 10 })

    expect(screen.getByRole('slider', { name: 'Volume' })).toHaveAttribute('aria-valuenow', '50')
  })

  it('rejects invalid bounds and non-positive steps explicitly', () => {
    expect(() => render(<Dial aria-label="Invalid bounds" min={10} max={5} />)).toThrow(RangeError)
    expect(() => render(<Dial aria-label="Non-finite bound" max={Infinity} />)).toThrow(RangeError)
    expect(() => render(<Dial aria-label="Invalid step" step={0} />)).toThrow(RangeError)
    expect(() => render(<Dial aria-label="Negative step" step={-1} />)).toThrow(RangeError)
  })

  it('applies the size, forwards the ref, and merges the class name', () => {
    const ref = createRef<HTMLDivElement>()
    render(<Dial ref={ref} className="extra" size="large" label="Volume" />)

    expect(ref.current).toHaveClass('m4x-dial', 'm4x-dial--large', 'extra')
    expect(ref.current?.querySelector('.m4x-dial__control')).toBeInTheDocument()
  })

  it('changes the value when the dial is clicked', () => {
    const onValueChange = vi.fn()
    const onValueCommitted = vi.fn()
    const { container } = render(
      <Dial
        aria-label="Volume"
        defaultValue={20}
        onValueChange={onValueChange}
        onValueCommitted={onValueCommitted}
      />,
    )

    const control = place(container)
    fireEvent.click(control, { clientX: 50, clientY: 10 })

    expect(screen.getByRole('slider', { name: 'Volume' })).toHaveAttribute('aria-valuenow', '50')
    expect(onValueChange).toHaveBeenLastCalledWith(50)
    expect(onValueCommitted).toHaveBeenLastCalledWith(50)
  })

  it('follows a pointer drag around the dial and commits on release', () => {
    const onValueChange = vi.fn()
    const onValueCommitted = vi.fn()
    const { container } = render(
      <Dial
        aria-label="Volume"
        defaultValue={20}
        onValueChange={onValueChange}
        onValueCommitted={onValueCommitted}
      />,
    )

    const control = place(container)
    const slider = screen.getByRole('slider', { name: 'Volume' })
    const root = container.querySelector('.m4x-dial')

    fireEvent.pointerDown(control, {
      button: 0,
      pointerId: 1,
      isPrimary: true,
      clientX: 50,
      clientY: 30,
    })
    expect(slider).toHaveAttribute('aria-valuenow', '20')

    fireEvent.pointerMove(window, { pointerId: 1, clientX: 50, clientY: 10 })
    expect(slider).toHaveAttribute('aria-valuenow', '50')
    expect(root).toHaveAttribute('data-moving', '')

    fireEvent.pointerMove(window, { pointerId: 1, clientX: 90, clientY: 50 })
    expect(slider).toHaveAttribute('aria-valuenow', '83')

    fireEvent.pointerUp(window, { pointerId: 1, clientX: 90, clientY: 50 })
    expect(onValueChange).toHaveBeenLastCalledWith(83)
    expect(onValueCommitted).toHaveBeenLastCalledWith(83)
    expect(root).not.toHaveAttribute('data-moving')

    fireEvent.click(control, { clientX: 50, clientY: 10 })
    expect(slider).toHaveAttribute('aria-valuenow', '83')
  })

  it('restores the previous value when Escape cancels a drag', () => {
    const onValueChange = vi.fn()
    const onValueCommitted = vi.fn()
    const { container } = render(
      <Dial
        aria-label="Volume"
        defaultValue={20}
        onValueChange={onValueChange}
        onValueCommitted={onValueCommitted}
      />,
    )

    const control = place(container)
    const slider = screen.getByRole('slider', { name: 'Volume' })

    fireEvent.pointerDown(control, {
      button: 0,
      pointerId: 1,
      isPrimary: true,
      clientX: 50,
      clientY: 30,
    })
    fireEvent.pointerMove(window, { pointerId: 1, clientX: 50, clientY: 10 })
    expect(slider).toHaveAttribute('aria-valuenow', '50')

    fireEvent.keyDown(window, { key: 'Escape' })
    expect(slider).toHaveAttribute('aria-valuenow', '20')

    fireEvent.pointerUp(window, { pointerId: 1, clientX: 50, clientY: 10 })
    fireEvent.click(control, { clientX: 50, clientY: 10 })
    expect(slider).toHaveAttribute('aria-valuenow', '20')
    expect(onValueCommitted).not.toHaveBeenCalled()
  })
})

describe('Dial stylesheet', () => {
  it('drops transitions while dragging and under reduced motion', () => {
    expect(dialStylesheet).toMatch(/\.m4x-dial\[data-moving\]\s+\.m4x-dial__indicator/)
    expect(dialStylesheet).toMatch(/\.m4x-dial\[data-moving\]\s+\.m4x-dial__thumb-orbit/)
    expect(dialStylesheet).toMatch(
      /@media \(prefers-reduced-motion: reduce\)\s*\{[\s\S]*\.m4x-dial__thumb-orbit/,
    )
  })

  it('shows focus on the control with the focus tokens', () => {
    expect(dialStylesheet).toMatch(/\.m4x-dial__control:focus-visible\s*\{/)
    expect(dialStylesheet).toMatch(/var\(--m4x-color-focus\)/)
  })
})
