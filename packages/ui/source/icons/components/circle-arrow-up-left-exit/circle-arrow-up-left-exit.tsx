import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-arrow-up-left-exit/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M13 13L3 3' }],
  ['path', { d: 'M3 8L3 3L8 3' }],
  ['path', { d: 'M10.44 3.14A9 9 0 1 1 3.14 10.44' }],
]

/**
 * Leaves the circle, going up and left.
 */
export const CircleArrowUpLeftExit = createAnimatedIcon({
  name: 'CircleArrowUpLeftExit',
  iconNode,
  ...ownMotion,
})
