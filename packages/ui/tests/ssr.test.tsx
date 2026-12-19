// @vitest-environment node
import { renderToString } from 'react-dom/server'
import { describe, expect, it } from 'vitest'

describe('server rendering', () => {
  it('imports the whole library without browser globals', async () => {
    expect(typeof window).toBe('undefined')

    const library = await import('../source/index.js')

    expect(Object.keys(library).length).toBeGreaterThan(0)
    // The first import of the whole library is slow.
  }, 30_000)

  it('renders common components to a string', async () => {
    const { Button, Spinner } = await import('../source/index.js')
    const html = renderToString(
      <Button>
        Save <Spinner />
      </Button>,
    )

    expect(html).toContain('Save')
  })
})
