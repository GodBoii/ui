import { render } from '@testing-library/react'
import axe from 'axe-core'
import { describe, expect, it } from 'vitest'

import { Button } from '../source/components/actions/button/index.js'

async function violations(container: HTMLElement): Promise<string[]> {
  const { violations: found } = await axe.run(container, {
    rules: { 'color-contrast': { enabled: false } },
  })

  return found.map(({ id, nodes }) => `${id}: ${String(nodes.length)}`)
}

describe('accessibility', () => {
  it('has no axe violations in a button with a label', async () => {
    const { container } = render(<Button>Save</Button>)

    expect(await violations(container)).toEqual([])
  })

  it('reports a button with no name', async () => {
    const { container } = render(<Button />)

    expect(await violations(container)).toContain('button-name: 1')
  })
})
