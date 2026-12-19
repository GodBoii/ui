import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-arrow-up-right-exit/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M11 13L21 3' }],
  ['path', { d: 'M16 3h5v5' }],
  ['path', { d: 'M20.86 10.44A9 9 0 1 1 13.56 3.14' }],
]

/**
 * Leaves the circle, going up and right.
 */
export const CircleArrowUpRightExit = createAnimatedIcon({
  name: 'CircleArrowUpRightExit',
  iconNode,
  ...ownMotion,
})
