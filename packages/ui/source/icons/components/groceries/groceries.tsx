import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/groceries/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 9h14l-1 12H6z' }],
  ['path', { d: 'M9 9V6M15 9V4' }],
  ['circle', { cx: 12, cy: 5, r: 2 }],
]

/**
 * A bag of groceries.
 */
export const Groceries = createAnimatedIcon({ name: 'Groceries', iconNode, ...ownMotion })
