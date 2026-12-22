import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef, useState } from 'react'
import { describe, expect, it, vi } from 'vitest'

import { Textarea } from '../../../../source/components/fields/textarea/index.js'

describe('Textarea', () => {
  it('renders a textarea associated with its label and forwards native attributes', () => {
    render(
      <Textarea label="Message" placeholder="Say hello" rows={5} maxLength={200} name="message" />,
    )

    const textarea = screen.getByRole('textbox', { name: 'Message' })

    expect(textarea.tagName).toBe('TEXTAREA')
    expect(textarea).toHaveAttribute('placeholder', 'Say hello')
    expect(textarea).toHaveAttribute('rows', '5')
    expect(textarea).toHaveAttribute('maxlength', '200')
    expect(textarea).toHaveAttribute('name', 'message')
  })

  it('shows three rows by default', () => {
    render(<Textarea label="Message" />)

    expect(screen.getByRole('textbox', { name: 'Message' })).toHaveAttribute('rows', '3')
  })

  it('forwards the ref to the native textarea', () => {
    const ref = createRef<HTMLTextAreaElement>()
    render(<Textarea ref={ref} label="Message" />)

    expect(ref.current).toBe(screen.getByRole('textbox', { name: 'Message' }))
  })

  it('supports uncontrolled and controlled values', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()

    function Controlled() {
      const [value, setValue] = useState('')

      return (
        <Textarea
          label="Controlled"
          value={value}
          onChange={(event) => {
            onChange(event.target.value)
            setValue(event.target.value.toUpperCase())
          }}
        />
      )
    }

    render(
      <>
        <Textarea label="Uncontrolled" defaultValue="start" />
        <Controlled />
      </>,
    )

    const uncontrolled = screen.getByRole('textbox', { name: 'Uncontrolled' })
    const controlled = screen.getByRole('textbox', { name: 'Controlled' })

    await user.type(uncontrolled, '!')
    await user.type(controlled, 'ab{Enter}c')

    expect(uncontrolled).toHaveValue('start!')
    expect(controlled).toHaveValue('AB\nC')
    expect(onChange).toHaveBeenCalled()
  })

  it('supports disabled and read-only states', () => {
    render(
      <>
        <Textarea aria-label="Disabled" disabled />
        <Textarea aria-label="Read only" readOnly value="Cannot edit" />
      </>,
    )

    expect(screen.getByRole('textbox', { name: 'Disabled' })).toBeDisabled()
    expect(screen.getByRole('textbox', { name: 'Read only' })).toHaveAttribute('readonly')
    expect(
      screen.getByRole('textbox', { name: 'Read only' }).closest('.m4x-field'),
    ).toHaveAttribute('data-readonly')
  })

  it('associates descriptions and errors accessibly', () => {
    render(
      <>
        <span id="external-help">External help</span>
        <Textarea
          label="Bio"
          aria-describedby="external-help"
          description="Tell us about yourself"
          error="Bio is too short"
        />
      </>,
    )

    const textarea = screen.getByRole('textbox', { name: 'Bio' })
    const description = screen.getByText('Tell us about yourself')
    const error = screen.getByText('Bio is too short')

    expect(textarea).toHaveAttribute('aria-invalid', 'true')
    expect(textarea).toHaveAttribute('aria-errormessage', error.id)
    expect(textarea.getAttribute('aria-describedby')).toBe(
      `external-help ${description.id} ${error.id}`,
    )
  })

  it('supports an invalid state without an error message', () => {
    render(<Textarea aria-label="Invalid field" invalid />)

    const textarea = screen.getByRole('textbox', { name: 'Invalid field' })

    expect(textarea).toHaveAttribute('aria-invalid', 'true')
    expect(textarea.closest('.m4x-field')).toHaveAttribute('data-invalid')
  })

  it('applies the resize modifier and always grows with its content', () => {
    render(
      <>
        <Textarea aria-label="Default" />
        <Textarea aria-label="Fixed" resize="none" />
      </>,
    )

    expect(screen.getByRole('textbox', { name: 'Default' })).toHaveClass('m4x-textarea--auto-size')
    expect(screen.getByRole('textbox', { name: 'Default' })).not.toHaveClass('m4x-textarea--fixed')
    expect(screen.getByRole('textbox', { name: 'Fixed' })).toHaveClass('m4x-textarea--fixed')
  })

  it('measures and smoothly resizes an auto sized field as its lines change', async () => {
    const width = vi
      .spyOn(HTMLElement.prototype, 'offsetWidth', 'get')
      .mockImplementation(function (this: HTMLElement) {
        return this.tagName === 'TEXTAREA' ? 200 : 0
      })
    const height = vi
      .spyOn(HTMLElement.prototype, 'offsetHeight', 'get')
      .mockImplementation(function (this: HTMLElement) {
        return this.tagName === 'TEXTAREA' ? Number.parseFloat(this.style.height) || 0 : 0
      })
    const client = vi
      .spyOn(HTMLElement.prototype, 'clientHeight', 'get')
      .mockImplementation(function (this: HTMLElement) {
        return this.tagName === 'TEXTAREA' ? Number.parseFloat(this.style.height) || 0 : 0
      })

    try {
      render(<Textarea aria-label="Auto" />)
      const textarea = screen.getByRole('textbox', { name: 'Auto' })
      let scrollHeight = 72
      Object.defineProperty(textarea, 'scrollHeight', {
        configurable: true,
        get: () => scrollHeight,
      })

      fireEvent.input(textarea)
      await waitFor(() => {
        expect(textarea.style.height).toBe('72px')
      })

      scrollHeight = 120
      fireEvent.input(textarea)
      await waitFor(() => {
        expect(textarea.style.height).toBe('120px')
      })
    } finally {
      width.mockRestore()
      height.mockRestore()
      client.mockRestore()
    }
  })

  it('keeps a consumer class on the textarea', () => {
    render(<Textarea aria-label="Notes" className="custom" />)

    expect(screen.getByRole('textbox', { name: 'Notes' })).toHaveClass(
      'm4x-field__control',
      'm4x-textarea',
      'custom',
    )
  })
})
