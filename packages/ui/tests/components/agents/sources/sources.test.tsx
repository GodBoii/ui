import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { Sources } from '../../../../source/components/agents/sources/index.js'
import { LocaleProvider } from '../../../../source/components/content/locale-provider/index.js'

describe('Sources', () => {
  it('counts its sources in the title', () => {
    const { rerender } = render(
      <Sources>
        <Sources.Item href="https://a.dev" title="A" />
      </Sources>,
    )

    expect(screen.getByRole('button', { name: /Used 1 source$/ })).toBeInTheDocument()

    rerender(
      <Sources>
        <Sources.Item href="https://a.dev" title="A" />
        <Sources.Item href="https://b.dev" title="B" />
      </Sources>,
    )

    expect(screen.getByRole('button', { name: /Used 2 sources/ })).toBeInTheDocument()
  })

  it('uses the plural of the language of the page', () => {
    render(
      <LocaleProvider locale="ru">
        <Sources>
          <Sources.Item href="https://a.dev" title="A" />
          <Sources.Item href="https://b.dev" title="B" />
          <Sources.Item href="https://c.dev" title="C" />
          <Sources.Item href="https://d.dev" title="D" />
          <Sources.Item href="https://e.dev" title="E" />
        </Sources>
      </LocaleProvider>,
    )

    expect(screen.getByRole('button', { name: /Использовано 5 источников/ })).toBeInTheDocument()
  })

  it('links each source to its page in a new tab, with its site', async () => {
    const user = userEvent.setup()
    render(
      <Sources>
        <Sources.Item
          description="About the thing"
          href="https://www.example.com/page"
          title="The page"
        />
      </Sources>,
    )

    await user.click(screen.getByRole('button'))

    const link = screen.getByRole('link', { name: /The page/ })

    expect(link).toHaveAttribute('href', 'https://www.example.com/page')
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noopener noreferrer')
    expect(screen.getByText('example.com')).toBeInTheDocument()
    expect(screen.getByText('About the thing')).toBeInTheDocument()
  })

  it('does not follow an address that runs code', () => {
    render(
      <Sources>
        <Sources.Item href="javascript:alert(1)" title="Bad" />
      </Sources>,
    )

    expect(screen.queryByRole('link')).not.toBeInTheDocument()
    expect(screen.getByText('Bad')).toBeInTheDocument()
  })

  it('lets its title be replaced', () => {
    render(
      <Sources title="Where this comes from">
        <Sources.Item href="https://a.dev" title="A" />
      </Sources>,
    )

    expect(screen.getByRole('button', { name: /Where this comes from/ })).toBeInTheDocument()
  })
})
