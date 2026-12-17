import { expect, it } from 'vitest'

import {
  groupTokens,
  searchTokens,
  type TabId,
} from '../../../../source/components/playground/theme/token-groups.ts'

const names = [
  '--m4x-color-primary',
  '--m4x-color-shadow',
  '--m4x-font-size-md',
  '--m4x-radius-md',
  '--m4x-easing-spring',
  '--m4x-blur-medium',
  '--m4x-something-new',
]
const tabs: TabId[] = ['colors', 'typography', 'layout', 'effects']

it('puts every variable in exactly one tab', () => {
  const placed = tabs.flatMap((tab) => groupTokens(names, tab).flatMap((group) => group.names))

  expect([...placed].sort()).toEqual([...names].sort())
})

it('keeps the icon stroke in the layout tab', () => {
  expect(groupTokens(['--m4x-icon-stroke'], 'layout')).toEqual([
    { id: 'layout:Icon stroke', title: 'Icon stroke', names: ['--m4x-icon-stroke'] },
  ])
})

it('groups semantic corner roles separately from the radius scale', () => {
  expect(groupTokens(['--m4x-radius-md', '--m4x-radius-surface'], 'layout')).toEqual([
    { id: 'layout:Corner roles', title: 'Corner roles', names: ['--m4x-radius-surface'] },
    { id: 'layout:Corners', title: 'Corners', names: ['--m4x-radius-md'] },
  ])
})

it('narrows a tab to the query', () => {
  expect(groupTokens(names, 'colors', 'PRIM').flatMap((group) => group.names)).toEqual([
    '--m4x-color-primary',
  ])
})

it('searches every tab at once', () => {
  expect(searchTokens(names, 'md').map((group) => group.title)).toEqual([
    'Typography: Sizes',
    'Layout: Corners',
  ])
})
