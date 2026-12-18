import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { iconCatalog } from '#/documentation/icon-catalog.ts'

import IconGallery from '../../../source/components/documentation/icon-gallery.tsx'

describe('icon gallery', () => {
  it('links each icon to its own page in the stacked layout', () => {
    render(<IconGallery />)

    expect(screen.getByRole('link', { name: 'activity' })).toHaveAttribute(
      'href',
      '/documentation/icons/activity',
    )
    expect(screen.queryByRole('button', { name: 'activity' })).not.toBeInTheDocument()
  })

  it('filters icons by search text and reports how many match', async () => {
    const user = userEvent.setup()
    render(<IconGallery />)

    await user.type(screen.getByRole('searchbox', { name: 'Search icons' }), 'pulse')

    expect(screen.getByRole('link', { name: 'activity' })).toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent(`of ${String(iconCatalog.length)} icons`)
    expect(screen.queryByRole('link', { name: 'archive' })).not.toBeInTheDocument()
  })

  it('selects an icon in place in the split layout', () => {
    render(<IconGallery layout="split" />)

    expect(screen.getByRole('button', { name: 'activity' })).toHaveAttribute('aria-pressed')
    expect(screen.queryByRole('link', { name: 'activity' })).not.toBeInTheDocument()
  })

  it('shows one page of icons and moves between pages', async () => {
    const user = userEvent.setup()
    const last = iconCatalog[iconCatalog.length - 1]?.name ?? ''
    render(<IconGallery />)

    expect(screen.getByRole('link', { name: 'activity' })).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: last })).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Go to last page' }))

    expect(screen.getByRole('link', { name: last })).toBeInTheDocument()
    // The page that leaves stays until its exit animation ends.
    await waitFor(() => {
      expect(screen.queryByRole('link', { name: 'activity' })).not.toBeInTheDocument()
    })
  })

  it('returns to the first page and hides the pager when a search fits on one page', async () => {
    const user = userEvent.setup()
    render(<IconGallery />)

    await user.click(screen.getByRole('button', { name: 'Go to next page' }))
    await user.type(screen.getByRole('searchbox', { name: 'Search icons' }), 'pulse')

    expect(screen.getByRole('link', { name: 'activity' })).toBeInTheDocument()
    expect(screen.queryByRole('navigation', { name: 'Pagination' })).not.toBeInTheDocument()
  })
})
