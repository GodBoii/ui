import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/stairs-arrow-up-right/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 19h4v-4h4v-4h4V7h6' }],
  ['path', { d: 'M10 7l6-6' }],
  ['path', { d: 'M12 1h4v4' }],
]

/**
 * Goes up the stairs.
 */
export const StairsArrowUpRight = createAnimatedIcon({
  name: 'StairsArrowUpRight',
  iconNode,
  ...ownMotion,
})
