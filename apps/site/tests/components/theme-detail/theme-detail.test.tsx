import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, expect, it } from 'vitest'

import { ThemeDetail } from '../../../source/components/theme-detail/theme-detail.tsx'

afterEach(() => {
  cleanup()
  window.localStorage.clear()
  document.getElementById('site-theme')?.remove()
  delete document.documentElement.dataset.theme
})

it('puts the theme of the page on the whole site', async () => {
  const user = userEvent.setup()
  render(<ThemeDetail name="glass" />)

  await user.click(screen.getByRole('button', { name: 'Use' }))

  expect(document.documentElement.dataset.theme).toBe('glass')
  expect(screen.getByRole('button', { name: 'In use' })).toHaveAttribute('aria-pressed', 'true')
})

it('sums the theme up under its preview, and keeps its code in another tab', async () => {
  const user = userEvent.setup()
  render(<ThemeDetail name="glass" />)

  expect(screen.getByRole('tab', { name: 'Summary' })).toHaveAttribute('aria-selected', 'true')
  expect(screen.getByText('DM Sans')).toBeInTheDocument()
  expect(screen.getByText('Colors, light')).toBeInTheDocument()
  expect(screen.getByText('Menus and dialogs blur 18px behind them')).toBeInTheDocument()

  await user.click(screen.getByRole('tab', { name: 'Code' }))

  expect(screen.getByRole('tab', { name: 'Code' })).toHaveAttribute('aria-selected', 'true')
})

it('has no code tab for the theme that changes nothing', () => {
  render(<ThemeDetail name="default" />)

  expect(screen.getByRole('tab', { name: 'Summary' })).toBeInTheDocument()
  expect(screen.queryByRole('tab', { name: 'Code' })).not.toBeInTheDocument()
})
