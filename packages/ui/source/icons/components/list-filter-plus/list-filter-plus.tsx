import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/list-filter-plus/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 6h12' }],
  ['path', { d: 'M5.5 12h7' }],
  ['path', { d: 'M8 18h2' }],
  ['path', { d: 'M18 9v8' }],
  ['path', { d: 'M14 13h8' }],
]

/**
 * Adds a filter.
 */
export const ListFilterPlus = createAnimatedIcon({ name: 'ListFilterPlus', iconNode, ...ownMotion })
