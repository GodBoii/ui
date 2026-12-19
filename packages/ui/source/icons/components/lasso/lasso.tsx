import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/lasso/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['ellipse', { cx: 13, cy: 8, rx: 8, ry: 5 }],
  ['path', { d: 'M7 12c-2 2-3 5-1 7s4 0 4 2' }],
]

/**
 * A lasso.
 */
export const Lasso = createAnimatedIcon({ name: 'Lasso', iconNode, ...ownMotion })
