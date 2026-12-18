import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/iv-bag/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7 3h10v11a5 5 0 0 1-10 0z' }],
  ['path', { d: 'M12 19v3' }],
  ['path', { d: 'M7 8h4M7 12h4' }],
]

/**
 * An IV bag.
 */
export const IvBag = createAnimatedIcon({ name: 'IvBag', iconNode, ...ownMotion })
