import { render } from '@testing-library/react'
import { act } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { StaggerOptions } from '../../../../../source/components/internal/primitives/stagger-options/stagger-options.js'

function installAnimate(): ReturnType<typeof vi.fn> {
  const animate = vi.fn(() => ({ cancel: vi.fn() }))

  Object.defineProperty(HTMLElement.prototype, 'animate', { configurable: true, value: animate })

  return animate
}

describe('StaggerOptions', () => {
  afterEach(() => {
    Reflect.deleteProperty(HTMLElement.prototype, 'animate')
  })

  it('brings the rows in when the popup that holds it opens', async () => {
    const animate = installAnimate()
    const { container } = render(
      <div className="m4x-floating-surface">
        <StaggerOptions />
        <div role="menuitem">One</div>
        <div role="menuitem">Two</div>
      </div>,
    )
    const popup = container.firstElementChild as HTMLElement

    expect(animate).not.toHaveBeenCalled()

    await act(async () => {
      popup.setAttribute('data-open', '')
      await Promise.resolve()
    })

    expect(animate).toHaveBeenCalledTimes(2)
  })

  it('cancels the row entrance and skips it while disabled', async () => {
    const cancel = vi.fn()
    const animate = vi.fn(() => ({ cancel }))
    Object.defineProperty(HTMLElement.prototype, 'animate', { configurable: true, value: animate })
    const { container, rerender } = render(
      <div className="m4x-floating-surface">
        <StaggerOptions />
        <div role="menuitem">One</div>
      </div>,
    )
    const popup = container.firstElementChild as HTMLElement

    await act(async () => {
      popup.setAttribute('data-open', '')
      await Promise.resolve()
    })
    expect(animate).toHaveBeenCalledTimes(1)

    rerender(
      <div className="m4x-floating-surface">
        <StaggerOptions enabled={false} />
        <div role="menuitem">One</div>
      </div>,
    )
    expect(cancel).toHaveBeenCalledTimes(1)

    rerender(
      <div className="m4x-floating-surface">
        <StaggerOptions enabled />
        <div role="menuitem">One</div>
      </div>,
    )
    expect(animate).toHaveBeenCalledTimes(1)

    await act(async () => {
      popup.removeAttribute('data-open')
      await Promise.resolve()
    })
    await act(async () => {
      popup.setAttribute('data-open', '')
      await Promise.resolve()
    })
    expect(animate).toHaveBeenCalledTimes(2)
  })

  it('finds the popup when it sits inside a wrapper, as in the menubar', async () => {
    const animate = installAnimate()
    const { container } = render(
      <div className="m4x-floating-surface">
        <div className="m4x-menubar__content">
          <StaggerOptions />
          <div role="menuitem">One</div>
        </div>
      </div>,
    )

    await act(async () => {
      ;(container.firstElementChild as HTMLElement).setAttribute('data-open', '')
      await Promise.resolve()
    })

    expect(animate).toHaveBeenCalledTimes(1)
  })
})
