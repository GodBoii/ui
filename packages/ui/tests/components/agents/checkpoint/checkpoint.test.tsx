import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { Checkpoint } from '../../../../source/components/agents/checkpoint/index.js'

describe('Checkpoint', () => {
  it('is named Checkpoint unless it has a name', () => {
    const { rerender } = render(<Checkpoint />)

    expect(screen.getByRole('group')).toHaveTextContent('Checkpoint')

    rerender(<Checkpoint meta="10:42">Before the migration</Checkpoint>)

    expect(screen.getByRole('group')).toHaveTextContent('Before the migration')
    expect(screen.getByText('10:42')).toBeInTheDocument()
  })

  it('goes back to the point only when it can', async () => {
    const user = userEvent.setup()
    const onRestore = vi.fn()
    const { rerender } = render(<Checkpoint />)

    expect(screen.queryByRole('button')).not.toBeInTheDocument()

    rerender(<Checkpoint onRestore={onRestore} />)
    await user.click(screen.getByRole('button', { name: 'Restore' }))

    expect(onRestore).toHaveBeenCalledOnce()
  })
})
