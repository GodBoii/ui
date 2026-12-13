import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { Plan } from '../../../../source/components/agents/plan/index.js'
import { Steps } from '../../../../source/components/agents/steps/index.js'
import { LocaleProvider } from '../../../../source/components/content/locale-provider/index.js'

describe('Plan', () => {
  it('shows the title, the description, and the steps open at first', () => {
    render(
      <Plan description="Three small changes" title="Fix the header">
        <Steps>
          <Steps.Step title="Edit the file" />
        </Steps>
      </Plan>,
    )

    expect(screen.getByRole('button', { name: /Fix the header/ })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
    expect(screen.getByText('Three small changes')).toBeInTheDocument()
    expect(screen.getByText('Edit the file')).toBeInTheDocument()
  })

  it('folds the steps away', async () => {
    const user = userEvent.setup()
    render(<Plan title="Fix the header">Steps</Plan>)

    await user.click(screen.getByRole('button'))

    expect(screen.getByRole('button')).toHaveAttribute('aria-expanded', 'false')
  })

  it('counts the steps that are done, with a bar', () => {
    render(<Plan completed={2} title="Fix the header" total={5} />)

    expect(screen.getByText('2 of 5')).toBeInTheDocument()
    expect(screen.getByRole('meter', { name: 'Progress' })).toHaveAttribute('aria-valuenow', '2')
  })

  it('shows no count without both numbers', () => {
    render(<Plan completed={2} title="Fix the header" />)

    expect(screen.queryByRole('meter')).not.toBeInTheDocument()
  })

  it('writes the count in the language of the page', () => {
    render(
      <LocaleProvider locale="es">
        <Plan completed={1} title="Plan" total={3} />
      </LocaleProvider>,
    )

    expect(screen.getByText('1 de 3')).toBeInTheDocument()
  })
})
