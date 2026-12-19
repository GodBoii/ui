import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/stairs-arrow-down-left/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M21 7h-4v4h-4v4H9v4H3' }],
  ['path', { d: 'M3 13l6-6' }],
  ['path', { d: 'M3 9v4h4' }],
]

/**
 * Goes down the stairs.
 */
export const StairsArrowDownLeft = createAnimatedIcon({
  name: 'StairsArrowDownLeft',
  iconNode,
  ...ownMotion,
})
