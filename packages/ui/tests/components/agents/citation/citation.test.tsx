import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { Citation } from '../../../../source/components/agents/citation/index.js'

describe('Citation', () => {
  it('is a link to the page, named by its number and its title', () => {
    render(
      <p>
        It grew <Citation href="https://example.com/report" index={1} title="Annual report" />
      </p>,
    )

    const link = screen.getByRole('link', { name: 'Source 1: Annual report' })

    expect(link).toHaveTextContent('1')
    expect(link).toHaveAttribute('href', 'https://example.com/report')
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noopener noreferrer')
  })

  it('shows a card with the page when it is focused', async () => {
    const user = userEvent.setup()
    render(
      <Citation
        description="Revenue grew 12%"
        href="https://www.example.com/report"
        index={2}
        title="Annual report"
      />,
    )

    await user.tab()

    expect(await screen.findByText('Revenue grew 12%')).toBeInTheDocument()
    expect(screen.getByText('example.com')).toBeInTheDocument()
  })

  it('does not link to an address that runs code', () => {
    render(<Citation href="javascript:alert(1)" index={3} title="Bad" />)

    expect(screen.queryByRole('link')).not.toBeInTheDocument()
    expect(screen.getByText('3')).toBeInTheDocument()
  })
})
