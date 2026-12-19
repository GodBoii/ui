import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/group/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 8V5a2 2 0 0 1 2-2h3' }],
  ['path', { d: 'M16 3h3a2 2 0 0 1 2 2v3' }],
  ['path', { d: 'M21 16v3a2 2 0 0 1-2 2h-3' }],
  ['path', { d: 'M8 21H5a2 2 0 0 1-2-2v-3' }],
  ['rect', { x: 7, y: 7, width: 5, height: 4, rx: 1 }],
  ['rect', { x: 12, y: 13, width: 5, height: 4, rx: 1 }],
]

/**
 * A group of items.
 */
export const Group = createAnimatedIcon({ name: 'Group', iconNode, ...ownMotion })
