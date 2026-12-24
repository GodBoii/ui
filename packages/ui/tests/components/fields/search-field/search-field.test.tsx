import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { ChangeEvent, SyntheticEvent } from 'react'
import { describe, expect, it, vi } from 'vitest'

import { SearchField } from '../../../../source/components/fields/search-field/index.js'

describe('SearchField', () => {
  it('reports every change, and clears with its button', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(<SearchField defaultValue="chairs" onValueChange={onValueChange} />)

    await user.click(screen.getByRole('button', { name: 'Clear search' }))

    expect(screen.getByRole('searchbox', { name: 'Search' })).toHaveValue('')
    expect(onValueChange).toHaveBeenLastCalledWith('')
  })

  it('returns focus to the field and reports onChange when cleared', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn<(event: ChangeEvent<HTMLInputElement>) => void>()
    render(<SearchField defaultValue="chairs" onChange={onChange} />)

    const field = screen.getByRole('searchbox', { name: 'Search' })
    await user.click(screen.getByRole('button', { name: 'Clear search' }))

    expect(field).toHaveFocus()
    expect(onChange).toHaveBeenCalled()
    expect(onChange.mock.calls.at(-1)?.[0].target.value).toBe('')
  })

  it('clears with Escape only while it has text', async () => {
    const user = userEvent.setup()
    render(<SearchField defaultValue="desk" />)
    const field = screen.getByRole('searchbox', { name: 'Search' })

    await user.click(field)
    await user.keyboard('{Escape}')
    expect(field).toHaveValue('')

    await user.keyboard('{Escape}')
    expect(field).toHaveValue('')
  })

  it('submits the search without also submitting the enclosing form', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()
    const onFormSubmit = vi.fn((event: SyntheticEvent<HTMLFormElement>) => {
      event.preventDefault()
    })
    render(
      <form onSubmit={onFormSubmit}>
        <SearchField onSubmit={onSubmit} />
        <button type="submit">Submit form</button>
      </form>,
    )

    await user.type(screen.getByRole('searchbox', { name: 'Search' }), 'lamp{Enter}')

    expect(onSubmit).toHaveBeenCalledExactlyOnceWith('lamp')
    expect(onFormSubmit).not.toHaveBeenCalled()

    await user.click(screen.getByRole('button', { name: 'Submit form' }))
    expect(onFormSubmit).toHaveBeenCalledOnce()
  })

  it('lets Enter submit the form when there is no search submit handler', async () => {
    const user = userEvent.setup()
    const onFormSubmit = vi.fn((event: SyntheticEvent<HTMLFormElement>) => {
      event.preventDefault()
    })
    render(
      <form onSubmit={onFormSubmit}>
        <SearchField />
        <button type="submit">Submit form</button>
      </form>,
    )

    await user.type(screen.getByRole('searchbox', { name: 'Search' }), 'lamp{Enter}')

    expect(onFormSubmit).toHaveBeenCalledOnce()
  })

  it('leaves composing and unidentified key events alone', () => {
    const onSubmit = vi.fn()
    render(<SearchField defaultValue="lamp" onSubmit={onSubmit} />)
    const field = screen.getByRole('searchbox', { name: 'Search' })

    expect(fireEvent.keyDown(field, { key: 'Enter', isComposing: true })).toBe(true)
    expect(fireEvent.keyDown(field, { key: 'Unidentified', code: 'Enter' })).toBe(true)
    expect(onSubmit).not.toHaveBeenCalled()

    expect(fireEvent.keyDown(field, { key: 'Enter' })).toBe(false)
    expect(onSubmit).toHaveBeenCalledExactlyOnceWith('lamp')
  })

  it('respects a consumer cancelling Enter', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()
    const onFormSubmit = vi.fn((event: SyntheticEvent<HTMLFormElement>) => {
      event.preventDefault()
    })
    render(
      <form onSubmit={onFormSubmit}>
        <SearchField
          onSubmit={onSubmit}
          onKeyDown={(event) => {
            if (event.key === 'Enter') event.preventDefault()
          }}
        />
        <button type="submit">Submit form</button>
      </form>,
    )

    const field = screen.getByRole('searchbox', { name: 'Search' })
    await user.type(field, 'lamp{Enter}')

    expect(field).toHaveValue('lamp')
    expect(onSubmit).not.toHaveBeenCalled()
    expect(onFormSubmit).not.toHaveBeenCalled()
  })

  it('does not submit a disabled field', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()
    const onFormSubmit = vi.fn((event: SyntheticEvent<HTMLFormElement>) => {
      event.preventDefault()
    })
    render(
      <form onSubmit={onFormSubmit}>
        <SearchField disabled onSubmit={onSubmit} />
        <button type="submit">Submit form</button>
      </form>,
    )

    const field = screen.getByRole('searchbox', { name: 'Search' })

    await user.click(field)
    await user.keyboard('{Enter}')

    expect(field).toBeDisabled()
    expect(field).not.toHaveFocus()
    expect(onSubmit).not.toHaveBeenCalled()
    expect(onFormSubmit).not.toHaveBeenCalled()
  })

  it('shows a spinner in place of the clear button while loading', () => {
    render(<SearchField defaultValue="lamp" loading />)

    expect(screen.getByRole('searchbox', { name: 'Search' })).toHaveAttribute('aria-busy', 'true')
    expect(screen.queryByRole('button', { name: 'Clear search' })).toBeNull()
  })

  it('shows its shortcut only while it is empty', () => {
    const { rerender } = render(<SearchField shortcut="⌘K" />)
    expect(screen.getByText('⌘K')).toBeInTheDocument()

    rerender(<SearchField value="x" shortcut="⌘K" />)
    expect(screen.queryByText('⌘K')).toBeNull()
  })
})
