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

it('puts the state layers and the pictures in the effects tab, each in a group of its own', () => {
  expect(
    groupTokens(['--m4x-opacity-hover', '--m4x-image-primary', '--m4x-blur-floating'], 'effects'),
  ).toEqual([
    { id: 'effects:Blur', title: 'Blur', names: ['--m4x-blur-floating'] },
    { id: 'effects:States', title: 'States', names: ['--m4x-opacity-hover'] },
    { id: 'effects:Fills', title: 'Fills', names: ['--m4x-image-primary'] },
  ])
})

it('keeps the display family with the other families', () => {
  expect(groupTokens(['--m4x-font-family-display'], 'typography')).toEqual([
    {
      id: 'typography:Families',
      title: 'Families',
      names: ['--m4x-font-family-display'],
    },
  ])
})
