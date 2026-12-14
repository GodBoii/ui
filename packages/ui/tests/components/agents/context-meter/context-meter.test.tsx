import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { ContextMeter } from '../../../../source/components/agents/context-meter/index.js'
import { LocaleProvider } from '../../../../source/components/content/locale-provider/index.js'

describe('ContextMeter', () => {
  it('is a meter with the share used, and says how many tokens', () => {
    render(<ContextMeter max={200_000} used={50_000} />)

    expect(screen.getByRole('meter', { name: 'Context' })).toHaveAttribute('aria-valuenow', '25')
    expect(screen.getByText('25%')).toBeInTheDocument()
    expect(screen.getByText('50K of 200K tokens')).toBeInTheDocument()
  })

  it('turns to the color of danger from the share given', () => {
    const { container, rerender } = render(<ContextMeter max={100} used={80} />)

    expect(container.querySelector('[data-variant="danger"]')).toBeNull()

    rerender(<ContextMeter max={100} used={95} />)

    expect(container.querySelector('.m4x-meter--danger, [data-variant="danger"]')).not.toBeNull()

    rerender(<ContextMeter max={100} used={80} warnAt={0.7} />)

    expect(container.querySelector('.m4x-meter--danger, [data-variant="danger"]')).not.toBeNull()
  })

  it('lists what takes the room', () => {
    render(
      <ContextMeter
        breakdown={[
          { label: 'Messages', value: 12_400 },
          { label: 'Tools', value: 3_000 },
        ]}
        max={200_000}
        used={15_400}
      />,
    )

    expect(screen.getByText('Messages')).toBeInTheDocument()
    expect(screen.getByText('12.4K')).toBeInTheDocument()
    expect(screen.getByText('3K')).toBeInTheDocument()
  })

  it('writes the numbers in the language of the page', () => {
    render(
      <LocaleProvider locale="es">
        <ContextMeter max={200_000} used={50_000} />
      </LocaleProvider>,
    )

    expect(screen.getByRole('meter', { name: 'Contexto' })).toBeInTheDocument()
    expect(screen.getByText(/50.*de 200.*tokens/)).toBeInTheDocument()
  })
})
