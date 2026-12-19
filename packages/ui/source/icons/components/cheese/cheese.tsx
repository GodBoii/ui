import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/cheese/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 13l18-7v13a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z' }],
  ['circle', { cx: 9, cy: 16, r: 1.5 }],
  ['circle', { cx: 16, cy: 13, r: 1 }],
]

/**
 * A wedge of cheese.
 */
export const Cheese = createAnimatedIcon({ name: 'Cheese', iconNode, ...ownMotion })
