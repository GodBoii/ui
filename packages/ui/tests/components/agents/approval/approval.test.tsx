import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { Approval } from '../../../../source/components/agents/approval/index.js'

describe('Approval', () => {
  it('is a group named by what the assistant wants to do', () => {
    render(<Approval title="Delete 3 files?" description="They cannot be restored." />)

    expect(screen.getByRole('group', { name: 'Delete 3 files?' })).toBeInTheDocument()
    expect(screen.getByText('They cannot be restored.')).toBeInTheDocument()
  })

  it('calls the one that is pressed', async () => {
    const user = userEvent.setup()
    const onApprove = vi.fn()
    const onDeny = vi.fn()
    render(<Approval title="Run it?" onApprove={onApprove} onDeny={onDeny} />)

    await user.click(screen.getByRole('button', { name: 'Approve' }))
    await user.click(screen.getByRole('button', { name: 'Deny' }))

    expect(onApprove).toHaveBeenCalledOnce()
    expect(onDeny).toHaveBeenCalledOnce()
  })

  it('shows the answer in place of the buttons once decided', () => {
    const { rerender } = render(<Approval state="approved" title="Run it?" />)

    expect(screen.queryByRole('button')).not.toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent('Approved')

    rerender(<Approval state="denied" title="Run it?" />)

    expect(screen.getByRole('status')).toHaveTextContent('Denied')
  })

  it('shows the detail between the question and the buttons', () => {
    render(
      <Approval title="Run it?">
        <code>rm -rf build</code>
      </Approval>,
    )

    expect(screen.getByText('rm -rf build')).toBeInTheDocument()
  })

  it('lets the text of the buttons change', () => {
    render(<Approval approveLabel="Allow once" denyLabel="Never" title="Run it?" />)

    expect(screen.getByRole('button', { name: 'Allow once' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Never' })).toBeInTheDocument()
  })
})
