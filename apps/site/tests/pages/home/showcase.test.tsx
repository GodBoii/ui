import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { ModeProvider } from '../../../source/components/mode/index.ts'
import { Showcase } from '../../../source/pages/home/showcase.tsx'

describe('landing showcase', () => {
  it('sends the icon cell to the icon catalogue of the documentation', () => {
    render(
      <ModeProvider>
        <Showcase />
      </ModeProvider>,
    )

    expect(screen.getByRole('link', { name: 'Browse the set' })).toHaveAttribute(
      'href',
      '/documentation/icons',
    )
  })

  it('lets each icon of the sample move under the pointer', () => {
    const { container } = render(
      <ModeProvider>
        <Showcase />
      </ModeProvider>,
    )
    const cells = container.querySelectorAll('.cell__icons li')

    expect(cells.length).toBeGreaterThan(0)

    for (const cell of cells) {
      // The movement follows a control, or anything marked as a trigger.
      expect(cell).toHaveAttribute('data-icon-trigger')
      expect(cell).toHaveAttribute('data-icon-hover')
    }
  })
})
