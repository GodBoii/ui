import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/trending-up-down/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 17l6-6 4 4 8-8' }],
  ['path', { d: 'M15 7h6v6' }],
  ['path', { d: 'M3 7l4 4' }],
]

/**
 * Goes up and down.
 */
export const TrendingUpDown = createAnimatedIcon({ name: 'TrendingUpDown', iconNode, ...ownMotion })
