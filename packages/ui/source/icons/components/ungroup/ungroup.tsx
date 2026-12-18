import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/ungroup/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 4, width: 8, height: 6, rx: 1 }],
  ['rect', { x: 13, y: 14, width: 8, height: 6, rx: 1 }],
  ['path', { d: 'M14 7h3v3M10 17H7v-3' }],
]

/**
 * Ungroups items.
 */
export const Ungroup = createAnimatedIcon({ name: 'Ungroup', iconNode, ...ownMotion })
