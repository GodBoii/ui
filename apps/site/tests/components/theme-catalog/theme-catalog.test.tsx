import { catalog } from '@dotm4x/ui-themes/options'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { ThemeCard, ThemeCatalog } from '../../../source/components/theme-catalog/theme-catalog.tsx'

it('links Customize to the playground with the theme', () => {
  const item = catalog.find(({ theme }) => theme.name === 'glass')

  if (!item) {
    throw new Error('no glass theme')
  }

  render(<ThemeCard item={item} mode="light" />)

  expect(screen.getByRole('link', { name: 'Customize glass' }).getAttribute('href')).toMatch(
    /^\/playground#theme=./,
  )
})

describe('theme catalog filters', () => {
  it('searches by words and says how many themes match', async () => {
    const user = userEvent.setup()
    render(<ThemeCatalog />)

    await user.type(screen.getByRole('searchbox', { name: 'Search themes' }), 'pixel')

    expect(screen.getByRole('link', { name: 'Customize pocket' })).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Customize graphite' })).not.toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent(`of ${String(catalog.length)} themes`)
  })

  it('offers the styles in a menu, like the icons do for their categories', () => {
    render(<ThemeCatalog />)

    expect(screen.getByRole('combobox', { name: 'Filter themes by style' })).toHaveTextContent(
      'All styles',
    )
  })
})
