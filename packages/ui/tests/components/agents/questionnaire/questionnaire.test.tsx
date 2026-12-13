import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { Questionnaire } from '../../../../source/components/agents/questionnaire/index.js'

function Example({ onSubmit = vi.fn(), onSkip }: { onSkip?: () => void; onSubmit?: () => void }) {
  return (
    <Questionnaire
      description="It changes how I write the code."
      title="A few questions"
      onSkip={onSkip}
      onSubmit={onSubmit}
    >
      <Questionnaire.Question label="Which framework?" name="framework" required>
        <Questionnaire.Option description="Server and client" label="React" value="react" />
        <Questionnaire.Option label="Vue" value="vue" />
      </Questionnaire.Question>
      <Questionnaire.Question kind="multiple" label="Which checks?" name="checks">
        <Questionnaire.Option label="Lint" value="lint" />
        <Questionnaire.Option label="Tests" value="tests" />
      </Questionnaire.Question>
      <Questionnaire.Question kind="text" label="Anything else?" name="notes" />
    </Questionnaire>
  )
}

describe('Questionnaire', () => {
  it('is a form named by its title', () => {
    render(<Example />)

    expect(screen.getByRole('form', { name: 'A few questions' })).toBeInTheDocument()
    expect(screen.getByText('It changes how I write the code.')).toBeInTheDocument()
  })

  it('cannot be sent until the required questions have an answer', async () => {
    const user = userEvent.setup()
    render(<Example />)

    expect(screen.getByRole('button', { name: 'Submit' })).toBeDisabled()

    await user.click(screen.getByRole('button', { name: /React/ }))

    expect(screen.getByRole('button', { name: 'Submit' })).toBeEnabled()
  })

  it('gives the answers by the name of each question', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()
    render(<Example onSubmit={onSubmit} />)

    await user.click(screen.getByRole('button', { name: /Vue/ }))
    await user.click(screen.getByRole('checkbox', { name: 'Lint' }))
    await user.click(screen.getByRole('checkbox', { name: 'Tests' }))
    await user.type(screen.getByRole('textbox', { name: 'Anything else?' }), 'Use pnpm')
    await user.click(screen.getByRole('button', { name: 'Submit' }))

    expect(onSubmit).toHaveBeenCalledExactlyOnceWith({
      framework: 'vue',
      checks: ['lint', 'tests'],
      notes: 'Use pnpm',
    })
  })

  it('changes the choice of a question that takes one answer', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()
    render(<Example onSubmit={onSubmit} />)

    await user.click(screen.getByRole('button', { name: /React/ }))
    await user.click(screen.getByRole('button', { name: /Vue/ }))
    await user.click(screen.getByRole('button', { name: 'Submit' }))

    expect(onSubmit).toHaveBeenCalledWith(expect.objectContaining({ framework: 'vue' }))
  })

  it('offers to skip only when it can', async () => {
    const user = userEvent.setup()
    const onSkip = vi.fn()
    const { rerender } = render(<Example />)

    expect(screen.queryByRole('button', { name: 'Skip' })).not.toBeInTheDocument()

    rerender(<Example onSkip={onSkip} />)
    await user.click(screen.getByRole('button', { name: 'Skip' }))

    expect(onSkip).toHaveBeenCalledOnce()
  })

  it('cannot be answered once it is disabled', () => {
    render(
      <Questionnaire disabled onSubmit={vi.fn()}>
        <Questionnaire.Question label="Which?" name="which">
          <Questionnaire.Option label="One" value="one" />
        </Questionnaire.Question>
      </Questionnaire>,
    )

    expect(screen.getByRole('button', { name: 'Submit' })).toBeDisabled()
    expect(screen.getByRole('button', { name: /One/ })).toBeDisabled()
  })

  it('needs its parts in the right place', () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => undefined)

    expect(() => render(<Questionnaire.Question label="Which?" name="which" />)).toThrow(
      'Questionnaire.Question must be rendered inside Questionnaire.',
    )
    expect(() => render(<Questionnaire.Option label="One" value="one" />)).toThrow(
      'Questionnaire.Option must be rendered inside Questionnaire.Question.',
    )

    error.mockRestore()
  })
})
