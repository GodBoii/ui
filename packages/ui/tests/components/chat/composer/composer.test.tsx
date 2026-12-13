import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { type ReactElement, useState } from 'react'
import { describe, expect, it, vi } from 'vitest'

import { Composer, type ComposerProps } from '../../../../source/components/chat/composer/index.js'
import { LocaleProvider } from '../../../../source/components/content/locale-provider/index.js'

function Example(props: Partial<ComposerProps>): ReactElement {
  return (
    <Composer onSubmit={vi.fn()} {...props}>
      <Composer.Input />
      <Composer.Actions>
        <Composer.Submit />
      </Composer.Actions>
    </Composer>
  )
}

describe('Composer', () => {
  it('sends the trimmed text with Enter and clears the field', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()
    render(<Example onSubmit={onSubmit} />)

    const input = screen.getByRole('textbox', { name: 'Message' })
    await user.type(input, '  Hello  {Enter}')

    expect(onSubmit).toHaveBeenCalledExactlyOnceWith('Hello')
    expect(input).toHaveValue('')
  })

  it('starts a new line with Shift and Enter', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()
    render(<Example onSubmit={onSubmit} />)

    const input = screen.getByRole('textbox', { name: 'Message' })
    await user.type(input, 'One{Shift>}{Enter}{/Shift}Two')

    expect(onSubmit).not.toHaveBeenCalled()
    expect(input).toHaveValue('One\nTwo')
  })

  it('does not send while an input method is composing text', () => {
    const onSubmit = vi.fn()
    render(<Example defaultValue="こんにちは" onSubmit={onSubmit} />)

    fireEvent.keyDown(screen.getByRole('textbox'), { key: 'Enter', isComposing: true })

    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('sends with Ctrl and Enter when Enter is not for sending', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()
    render(<Example submitOnEnter={false} onSubmit={onSubmit} />)

    const input = screen.getByRole('textbox')
    await user.type(input, 'Hello{Enter}')
    expect(onSubmit).not.toHaveBeenCalled()

    await user.type(input, '{Control>}{Enter}{/Control}')
    expect(onSubmit).toHaveBeenCalledExactlyOnceWith('Hello')
  })

  it('disables the send button until there is text, unless an empty text is allowed', () => {
    const { rerender } = render(<Example />)

    expect(screen.getByRole('button', { name: 'Send' })).toBeDisabled()

    rerender(<Example allowEmpty />)

    expect(screen.getByRole('button', { name: 'Send' })).toBeEnabled()
  })

  it('sends with the button', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()
    render(<Example defaultValue="Hi" onSubmit={onSubmit} />)

    await user.click(screen.getByRole('button', { name: 'Send' }))

    expect(onSubmit).toHaveBeenCalledExactlyOnceWith('Hi')
  })

  it('turns the send button into a stop button while busy and sends nothing', async () => {
    const user = userEvent.setup()
    const onStop = vi.fn()
    const onSubmit = vi.fn()
    render(<Example busy defaultValue="Hi" onStop={onStop} onSubmit={onSubmit} />)

    await user.type(screen.getByRole('textbox'), '{Enter}')
    await user.click(screen.getByRole('button', { name: 'Stop' }))

    expect(onSubmit).not.toHaveBeenCalled()
    expect(onStop).toHaveBeenCalledOnce()
    expect(screen.queryByRole('button', { name: 'Send' })).not.toBeInTheDocument()
  })

  it('does not send while disabled', () => {
    const onSubmit = vi.fn()
    render(<Example disabled defaultValue="Hi" onSubmit={onSubmit} />)

    expect(screen.getByRole('textbox')).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Send' })).toBeDisabled()
  })

  it('reports changes and asks for an empty text after sending in controlled mode', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()

    function Controlled(): ReactElement {
      const [value, setValue] = useState('')

      return (
        <Example
          value={value}
          onValueChange={(next) => {
            onValueChange(next)
            setValue(next)
          }}
        />
      )
    }

    render(<Controlled />)
    await user.type(screen.getByRole('textbox'), 'Hi{Enter}')

    expect(onValueChange).toHaveBeenNthCalledWith(1, 'H')
    expect(onValueChange).toHaveBeenLastCalledWith('')
    expect(screen.getByRole('textbox')).toHaveValue('')
  })

  it('lets a text prop win over the translation and follows the language of the page', () => {
    const { rerender } = render(<Example />)

    expect(screen.getByRole('textbox')).toHaveAttribute('placeholder', 'Write a message…')

    rerender(
      <LocaleProvider locale="es">
        <Example />
      </LocaleProvider>,
    )

    expect(screen.getByRole('textbox', { name: 'Mensaje' })).toHaveAttribute(
      'placeholder',
      'Escribe un mensaje…',
    )

    rerender(
      <Composer onSubmit={vi.fn()}>
        <Composer.Input label="Question" placeholder="Ask" />
      </Composer>,
    )

    expect(screen.getByRole('textbox', { name: 'Question' })).toHaveAttribute('placeholder', 'Ask')
  })

  it('passes the chosen files from the attach button', async () => {
    const user = userEvent.setup()
    const onFiles = vi.fn()
    const file = new File(['content'], 'notes.txt', { type: 'text/plain' })
    const { container } = render(
      <Composer onSubmit={vi.fn()}>
        <Composer.Input />
        <Composer.Actions>
          <Composer.Attach onFiles={onFiles} />
        </Composer.Actions>
      </Composer>,
    )

    expect(screen.getByRole('button', { name: 'Attach files' })).toBeInTheDocument()

    const picker = container.querySelector<HTMLInputElement>('input[type="file"]')

    expect(picker).not.toBeNull()

    if (picker) {
      await user.upload(picker, file)
    }

    expect(onFiles).toHaveBeenCalledExactlyOnceWith([file])
  })

  it('lists attachments with a named remove button', async () => {
    const user = userEvent.setup()
    const onRemove = vi.fn()
    render(
      <Composer onSubmit={vi.fn()}>
        <Composer.Attachments aria-label="Attachments">
          <Composer.Attachment name="report.pdf" onRemove={onRemove} />
          <Composer.Attachment name="plain.txt" />
        </Composer.Attachments>
        <Composer.Input />
      </Composer>,
    )

    expect(screen.getAllByRole('listitem')).toHaveLength(2)

    await user.click(screen.getByRole('button', { name: 'Remove report.pdf' }))

    expect(onRemove).toHaveBeenCalledOnce()
    expect(screen.queryByRole('button', { name: 'Remove plain.txt' })).not.toBeInTheDocument()
  })

  it('needs the composer around its parts', () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => undefined)

    expect(() => render(<Composer.Input />)).toThrow(
      'Composer.Input must be rendered inside Composer.',
    )

    error.mockRestore()
  })
})
