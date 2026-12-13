import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Typing } from '../../../../source/components/chat/typing/index.js'
import { LocaleProvider } from '../../../../source/components/content/locale-provider/index.js'

describe('Typing', () => {
  it('is a status named Typing, and hides its dots from assistive technology', () => {
    const { container } = render(<Typing />)

    expect(screen.getByRole('status', { name: 'Typing' })).toBeInTheDocument()
    expect(container.querySelector('.m4x-typing__dots')).toHaveAttribute('aria-hidden', 'true')
  })

  it('follows the language of the page, and a label wins over it', () => {
    const { rerender } = render(
      <LocaleProvider locale="es">
        <Typing />
      </LocaleProvider>,
    )

    expect(screen.getByRole('status', { name: 'Escribiendo' })).toBeInTheDocument()

    rerender(
      <LocaleProvider locale="es">
        <Typing label="Pensando" />
      </LocaleProvider>,
    )

    expect(screen.getByRole('status', { name: 'Pensando' })).toBeInTheDocument()
  })

  it('announces its text instead of a name when it has children', () => {
    render(<Typing>Ada is typing</Typing>)

    const status = screen.getByRole('status')

    expect(status).toHaveTextContent('Ada is typing')
    expect(status).not.toHaveAttribute('aria-label')
  })

  it('lets aria-label win and forwards its ref and attributes', () => {
    let element: HTMLSpanElement | null = null
    render(
      <Typing
        ref={(node) => {
          element = node
        }}
        aria-label="Writing"
        className="mine"
      >
        text
      </Typing>,
    )

    expect(element).toBe(screen.getByRole('status', { name: 'Writing' }))
    expect(element).toHaveClass('m4x-typing', 'mine')
  })
})
