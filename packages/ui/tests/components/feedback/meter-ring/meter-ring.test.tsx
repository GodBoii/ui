import { readFileSync } from 'node:fs'
import path from 'node:path'

import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vitest'

import {
  MeterRing,
  type MeterRingSize,
  type MeterRingVariant,
} from '../../../../source/components/feedback/meter-ring/index.js'

const stylesheet = readFileSync(
  path.join(
    import.meta.dirname,
    '../../../../source/components/feedback/meter-ring/meter-ring.css',
  ),
  'utf8',
)

function getArc(meter: HTMLElement): SVGElement {
  const arc = meter.querySelector('.m4x-meter-ring__arc')

  if (!(arc instanceof SVGElement)) {
    throw new Error('Expected MeterRing to render an arc')
  }

  return arc
}

function arcOffset(meter: HTMLElement): string {
  return getArc(meter).getAttribute('style') ?? ''
}

describe('MeterRing', () => {
  it('names the ring, sets its range, and writes the amount as a percent of the range', () => {
    render(<MeterRing showValue label="Storage" locale="en-US" max={200} value={50} />)
    const meter = screen.getByRole('meter', { name: 'Storage' })

    expect(meter).toHaveAttribute('aria-valuemin', '0')
    expect(meter).toHaveAttribute('aria-valuemax', '200')
    expect(meter).toHaveAttribute('aria-valuenow', '50')
    expect(meter).toHaveAttribute('aria-valuetext', '25%')
    expect(screen.getByText('25%')).toBeInTheDocument()
    expect(arcOffset(meter)).toContain('stroke-dashoffset: 75')
  })

  it('writes the number with a format', () => {
    render(
      <MeterRing
        showValue
        format={{ style: 'unit', unit: 'gigabyte' }}
        label="Storage"
        locale="en-US"
        value={12}
      />,
    )

    expect(screen.getByText('12 GB')).toBeInTheDocument()
    expect(screen.getByRole('meter')).toHaveAttribute('aria-valuetext', '12 GB')
  })

  it('keeps the amount within its range and updates the arc', () => {
    const { rerender } = render(<MeterRing aria-label="Load" value={140} />)

    expect(screen.getByRole('meter', { name: 'Load' })).toHaveAttribute('aria-valuenow', '100')
    expect(arcOffset(screen.getByRole('meter'))).toContain('stroke-dashoffset: 0')

    rerender(<MeterRing aria-label="Load" value={-20} />)

    expect(screen.getByRole('meter', { name: 'Load' })).toHaveAttribute('aria-valuenow', '0')
    expect(arcOffset(screen.getByRole('meter'))).toContain('stroke-dashoffset: 100')
  })

  it('measures the ring against a custom minimum and maximum', () => {
    render(<MeterRing aria-label="Balance" max={50} min={-50} value={25} />)
    const meter = screen.getByRole('meter', { name: 'Balance' })

    expect(meter).toHaveAttribute('aria-valuemin', '-50')
    expect(meter).toHaveAttribute('aria-valuemax', '50')
    expect(meter).toHaveAttribute('aria-valuenow', '25')
    expect(arcOffset(meter)).toContain('stroke-dashoffset: 25')
  })

  it('handles a NaN value and invalid bounds gracefully', () => {
    render(<MeterRing aria-label="Invalid" max={Number.NaN} min={Number.NaN} value={Number.NaN} />)
    const meter = screen.getByRole('meter', { name: 'Invalid' })

    expect(meter).toHaveAttribute('aria-valuemin', '0')
    expect(meter).toHaveAttribute('aria-valuemax', '100')
    expect(meter).toHaveAttribute('aria-valuenow', '0')
    expect(arcOffset(meter)).toContain('stroke-dashoffset: 100')
  })

  it('renders a decorative SVG ring with a track and an arc', () => {
    const { container } = render(<MeterRing aria-label="Load" value={40} />)
    const meter = screen.getByRole('meter', { name: 'Load' })
    const svg = container.querySelector('svg')

    expect(svg).toHaveAttribute('aria-hidden', 'true')
    expect(svg).toHaveAttribute('focusable', 'false')
    expect(container.querySelector('.m4x-meter-ring__track')).not.toBeNull()
    expect(getArc(meter)).toBeInTheDocument()
    expect(meter).not.toHaveAttribute('tabindex')
  })

  it('hides the value unless showValue is set, and keeps the visible label', () => {
    const { container, rerender } = render(<MeterRing label="Storage" value={50} />)

    expect(container.querySelector('.m4x-meter-ring__value')).toBeNull()
    expect(screen.getByText('Storage')).toBeInTheDocument()

    rerender(<MeterRing label="Storage" showValue value={50} />)

    expect(container.querySelector('.m4x-meter-ring__value')).toHaveTextContent('50%')
  })

  it('accepts an aria-label or aria-labelledby for its accessible name', () => {
    const { rerender } = render(<MeterRing aria-label="Memory" value={30} />)

    expect(screen.getByRole('meter', { name: 'Memory' })).toBeInTheDocument()

    rerender(
      <>
        <span id="disk-label">Disk use</span>
        <MeterRing aria-labelledby="disk-label" value={30} />
      </>,
    )

    expect(screen.getByRole('meter', { name: 'Disk use' })).toBeInTheDocument()
  })

  it('forwards the ref, custom class, and style to the meter element', () => {
    const ref = createRef<HTMLDivElement>()
    render(
      <MeterRing
        ref={ref}
        aria-label="Load"
        className="extra"
        style={{ marginBlockStart: '8px' }}
        value={1}
      />,
    )
    const meter = screen.getByRole('meter', { name: 'Load' })

    expect(ref.current).toBe(meter)
    expect(meter).toHaveClass(
      'm4x-meter-ring',
      'm4x-meter-ring--medium',
      'm4x-meter-ring--primary',
      'extra',
    )
    expect(meter.style.marginBlockStart).toBe('8px')
  })

  it.each<MeterRingSize>(['small', 'medium', 'large'])('applies the %s size class', (size) => {
    render(<MeterRing aria-label="Load" size={size} value={50} />)

    expect(screen.getByRole('meter')).toHaveClass(`m4x-meter-ring--${size}`)
  })

  it.each<MeterRingVariant>(['primary', 'success', 'danger'])(
    'applies the %s variant class',
    (variant) => {
      render(<MeterRing aria-label="Load" value={50} variant={variant} />)

      expect(screen.getByRole('meter')).toHaveClass(`m4x-meter-ring--${variant}`)
    },
  )

  it('disables the arc transition under reduced motion', () => {
    expect(stylesheet).toMatch(
      /@media \(prefers-reduced-motion: reduce\)\s*\{\s*\.m4x-meter-ring__arc\s*\{\s*transition:\s*none;/,
    )
  })

  it('renders with a reduced motion preference without errors', () => {
    const originalMatchMedia: unknown = Reflect.get(window, 'matchMedia')
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: query.includes('prefers-reduced-motion: reduce'),
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }))

    try {
      render(<MeterRing showValue label="Load" value={50} />)

      expect(screen.getByRole('meter', { name: 'Load' })).toHaveAttribute('aria-valuenow', '50')
    } finally {
      Reflect.set(window, 'matchMedia', originalMatchMedia)
    }
  })
})
