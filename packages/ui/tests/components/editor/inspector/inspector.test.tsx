import { render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'

import { Inspector } from '../../../../source/components/editor/inspector/index.js'
it('replaces stale controls when selection clears', () => {
  render(
    <Inspector.Root selected={false} empty="Choose a layer">
      <Inspector.Section title="Position">X</Inspector.Section>
    </Inspector.Root>,
  )
  expect(screen.getByText('Choose a layer')).toBeVisible()
  expect(screen.queryByText('Position')).toBeNull()
})
