import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { RunStatus } from '../../../../source/components/agents/run-status/index.js'

describe('RunStatus', () => {
  it('is a status that names where the run is', () => {
    render(<RunStatus status="running" />)

    expect(screen.getByRole('status')).toHaveTextContent('Running')
  })

  it('says what it is doing in place of the name of the status', () => {
    render(<RunStatus status="running">Searching the web</RunStatus>)

    expect(screen.getByRole('status')).toHaveTextContent('Searching the web')
    expect(screen.getByRole('status')).not.toHaveTextContent('Running')
  })

  it('writes how long it has taken', () => {
    render(<RunStatus elapsed={75} status="running" />)

    expect(screen.getByText('1m 15s')).toBeInTheDocument()
  })

  it('offers to stop only while it runs', async () => {
    const user = userEvent.setup()
    const onStop = vi.fn()
    const { rerender } = render(<RunStatus status="running" onStop={onStop} />)

    await user.click(screen.getByRole('button', { name: 'Stop' }))

    expect(onStop).toHaveBeenCalledOnce()

    rerender(<RunStatus status="complete" onStop={onStop} />)

    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('has no stop button without a function to call', () => {
    render(<RunStatus status="running" />)

    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })
})
