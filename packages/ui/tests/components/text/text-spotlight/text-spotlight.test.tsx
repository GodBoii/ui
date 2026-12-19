import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { TextSpotlight } from '../../../../source/components/text/text-spotlight/index.js'

describe('TextSpotlight', () => {
  it('renders, forwards its ref, and merges the class name', () => {
    const ref = createRef<HTMLSpanElement>()

    render(
      <TextSpotlight ref={ref} className="custom" data-testid="subject">
        Hello
      </TextSpotlight>,
    )

    const subject = screen.getByTestId('subject')

    expect(ref.current).toBe(subject)
    expect(subject).toHaveClass('custom')
  })

  it('unmounts without errors', () => {
    const { unmount } = render(
      <TextSpotlight className="custom" data-testid="subject">
        Hello
      </TextSpotlight>,
    )

    expect(() => {
      unmount()
    }).not.toThrow()
  })
})
