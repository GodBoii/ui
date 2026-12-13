import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Diff } from '../../../../source/components/agents/diff/index.js'

describe('Diff', () => {
  it('compares two texts and counts the changes', () => {
    render(<Diff after={'a\nx\ny'} before={'a\nb'} filename="notes.txt" />)

    expect(screen.getByText('notes.txt')).toBeInTheDocument()
    expect(screen.getByText('+2')).toBeInTheDocument()
    expect(screen.getByText('−1')).toBeInTheDocument()
    expect(screen.getByText('2 added, 1 removed')).toBeInTheDocument()
  })

  it('marks each line as added or removed, with a sign and not only a color', () => {
    const { container } = render(<Diff after={'a\nx'} before={'a\nb'} />)

    expect(container.querySelector('[data-variant="added"]')).toHaveTextContent('x')
    expect(container.querySelector('[data-variant="removed"]')).toHaveTextContent('b')
  })

  it('shows a unified diff', () => {
    const { container } = render(
      <Diff patch={'--- a/x\n+++ b/x\n@@ -1 +1 @@\n-old\n+new'} filename="x" />,
    )

    expect(screen.getByText('@@ -1 +1 @@')).toBeInTheDocument()
    expect(container.querySelector('[data-variant="added"]')).toHaveTextContent('new')
    expect(screen.queryByText('--- a/x')).not.toBeInTheDocument()
  })

  it('leaves out the lines far from a change, unless all are asked for', () => {
    const before = Array.from({ length: 30 }, (_, index) => `line ${String(index)}`).join('\n')
    const after = before.replace('line 15', 'changed')
    const { rerender } = render(<Diff after={after} before={before} />)

    expect(screen.queryByText('line 0')).not.toBeInTheDocument()
    expect(screen.getByText('line 14')).toBeInTheDocument()

    rerender(<Diff after={after} before={before} context={Infinity} />)

    expect(screen.getByText('line 0')).toBeInTheDocument()
  })
})
