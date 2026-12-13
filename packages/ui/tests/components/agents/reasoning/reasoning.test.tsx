import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { Reasoning } from '../../../../source/components/agents/reasoning/index.js'
import { LocaleProvider } from '../../../../source/components/content/locale-provider/index.js'

describe('Reasoning', () => {
  it('is open and says it is thinking while it streams', () => {
    render(<Reasoning streaming>Looking at the files</Reasoning>)

    expect(screen.getByRole('button', { name: /Thinking…/ })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
    expect(screen.getByRole('img', { name: 'Running' })).toBeInTheDocument()
  })

  it('closes when the thinking ends, and says how long it took', () => {
    const { rerender } = render(
      <Reasoning streaming duration={4}>
        Looking at the files
      </Reasoning>,
    )

    rerender(<Reasoning duration={4}>Looking at the files</Reasoning>)

    const trigger = screen.getByRole('button', { name: /Thought for 4 seconds/ })

    expect(trigger).toHaveAttribute('aria-expanded', 'false')
  })

  it('says it thought when it does not know for how long', () => {
    render(<Reasoning>Done</Reasoning>)

    expect(screen.getByRole('button', { name: /Thought/ })).toBeInTheDocument()
    expect(screen.queryByText(/for/)).not.toBeInTheDocument()
  })

  it('lets someone open it after it closed', async () => {
    const user = userEvent.setup()
    render(<Reasoning duration={2}>Hidden thoughts</Reasoning>)

    await user.click(screen.getByRole('button'))

    expect(screen.getByRole('button')).toHaveAttribute('aria-expanded', 'true')
  })

  it('opens again when a new thinking starts', () => {
    const { rerender } = render(<Reasoning>One</Reasoning>)

    rerender(<Reasoning streaming>One</Reasoning>)

    expect(screen.getByRole('button')).toHaveAttribute('aria-expanded', 'true')
  })

  it('writes the time in the language of the page', () => {
    render(
      <LocaleProvider locale="es">
        <Reasoning duration={4}>Hecho</Reasoning>
      </LocaleProvider>,
    )

    expect(screen.getByRole('button', { name: /Pensó durante 4 segundos/ })).toBeInTheDocument()
  })

  it('follows the open prop when it is controlled', () => {
    render(
      <Reasoning open={false} streaming>
        Thinking
      </Reasoning>,
    )

    expect(screen.getByRole('button')).toHaveAttribute('aria-expanded', 'false')
  })
})
