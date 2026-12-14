import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Steps } from '../../../../source/components/agents/steps/index.js'

describe('Steps', () => {
  it('lists the steps in order, each with its status', () => {
    render(
      <Steps aria-label="Plan">
        <Steps.Step status="complete" title="Read the file" />
        <Steps.Step status="running" title="Write the test" />
        <Steps.Step title="Run it" />
      </Steps>,
    )

    expect(screen.getAllByRole('listitem')).toHaveLength(3)
    expect(screen.getByRole('img', { name: 'Complete' })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Running' })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Pending' })).toBeInTheDocument()
  })

  it('can be opened only when it has detail', () => {
    render(
      <Steps>
        <Steps.Step title="Plain" />
        <Steps.Step title="With detail">More about it</Steps.Step>
      </Steps>,
    )

    expect(screen.getAllByRole('button')).toHaveLength(1)
    expect(screen.getByRole('button', { name: /With detail/ })).toBeInTheDocument()
  })

  it('shows what is at the end of the row', () => {
    render(
      <Steps>
        <Steps.Step meta="3s" status="complete" title="Build" />
      </Steps>,
    )

    expect(screen.getByText('3s')).toBeInTheDocument()
  })
})
