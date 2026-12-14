import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { Trace, type TraceStatus } from '../../../../source/components/agents/trace/index.js'
import { LocaleProvider } from '../../../../source/components/content/locale-provider/index.js'

describe('Trace', () => {
  it('names its status for assistive technology, in the language of the page', () => {
    const { rerender } = render(
      <Trace status="running">
        <Trace.Trigger>Search</Trace.Trigger>
      </Trace>,
    )

    expect(screen.getByRole('img', { name: 'Running' })).toBeInTheDocument()

    rerender(
      <LocaleProvider locale="es">
        <Trace status="complete">
          <Trace.Trigger>Buscar</Trace.Trigger>
        </Trace>
      </LocaleProvider>,
    )

    expect(screen.getByRole('img', { name: 'Completado' })).toBeInTheDocument()
  })

  it('names every status', () => {
    const names: { [status in TraceStatus]: string } = {
      pending: 'Pending',
      running: 'Running',
      waiting: 'Waiting',
      complete: 'Complete',
      error: 'Failed',
      cancelled: 'Cancelled',
    }

    for (const [status, name] of Object.entries(names)) {
      const { unmount } = render(<Trace.Status status={status as TraceStatus} />)

      expect(screen.getByRole('img', { name })).toBeInTheDocument()
      unmount()
    }
  })

  it('opens and closes its content with the trigger', async () => {
    const user = userEvent.setup()
    render(
      <Trace>
        <Trace.Trigger>Search</Trace.Trigger>
        <Trace.Content>The detail</Trace.Content>
      </Trace>,
    )

    const trigger = screen.getByRole('button', { name: /Search/ })

    expect(trigger).toHaveAttribute('aria-expanded', 'false')

    await user.click(trigger)

    expect(trigger).toHaveAttribute('aria-expanded', 'true')
  })

  it('reports and follows its open state', async () => {
    const user = userEvent.setup()
    const states: boolean[] = []
    const { rerender } = render(
      <Trace open={false} onOpenChange={(open) => states.push(open)}>
        <Trace.Trigger>Search</Trace.Trigger>
        <Trace.Content>The detail</Trace.Content>
      </Trace>,
    )

    await user.click(screen.getByRole('button'))

    expect(states).toEqual([true])
    expect(screen.getByRole('button')).toHaveAttribute('aria-expanded', 'false')

    rerender(
      <Trace open>
        <Trace.Trigger>Search</Trace.Trigger>
        <Trace.Content>The detail</Trace.Content>
      </Trace>,
    )

    expect(screen.getByRole('button')).toHaveAttribute('aria-expanded', 'true')
  })

  it('is plain text, with no button, when there is nothing to open', () => {
    render(
      <Trace expandable={false} status="complete">
        <Trace.Trigger meta="2s">Read the file</Trace.Trigger>
      </Trace>,
    )

    expect(screen.queryByRole('button')).not.toBeInTheDocument()
    expect(screen.getByText('Read the file')).toBeInTheDocument()
    expect(screen.getByText('2s')).toBeInTheDocument()
  })

  it('lets an icon of your own replace the one of the status', () => {
    render(
      <Trace status="complete">
        <Trace.Trigger icon={<span data-testid="mine" />}>Search</Trace.Trigger>
      </Trace>,
    )

    expect(screen.getByTestId('mine')).toBeInTheDocument()
    expect(screen.queryByRole('img', { name: 'Complete' })).not.toBeInTheDocument()
  })

  it('shows the name of a status beside its icon when asked', () => {
    render(<Trace.Status showLabel status="error" />)

    expect(screen.getByText('Failed')).toBeVisible()
    expect(screen.queryByRole('img')).not.toBeInTheDocument()
  })

  it('chains its entries in a list', () => {
    render(
      <Trace.List aria-label="Steps">
        <Trace expandable={false}>
          <Trace.Trigger>One</Trace.Trigger>
        </Trace>
        <Trace expandable={false}>
          <Trace.Trigger>Two</Trace.Trigger>
        </Trace>
      </Trace.List>,
    )

    expect(screen.getAllByRole('listitem')).toHaveLength(2)
    expect(screen.getByRole('list', { name: 'Steps' })).toBeInTheDocument()
  })
})
