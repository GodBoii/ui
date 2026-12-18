import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/weight/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 5, r: 2 }],
  ['path', { d: 'M7 8h10l3 13H4z' }],
]

/**
 * A weight.
 */
export const Weight = createAnimatedIcon({ name: 'Weight', iconNode, ...ownMotion })
