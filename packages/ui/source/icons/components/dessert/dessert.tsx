import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/dessert/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 14h16v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z' }],
  ['path', { d: 'M6 14a6 6 0 0 1 12 0' }],
  ['path', { d: 'M12 8V6' }],
  ['circle', { cx: 12, cy: 4.5, r: 1.5 }],
]

/**
 * A dessert.
 */
export const Dessert = createAnimatedIcon({ name: 'Dessert', iconNode, ...ownMotion })
