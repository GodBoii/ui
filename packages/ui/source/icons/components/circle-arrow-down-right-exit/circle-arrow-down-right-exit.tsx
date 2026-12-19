import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-arrow-down-right-exit/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M11 11L21 21' }],
  ['path', { d: 'M21 16L21 21L16 21' }],
  ['path', { d: 'M13.56 20.86A9 9 0 1 1 20.86 13.56' }],
]

/**
 * Leaves the circle, going down and right.
 */
export const CircleArrowDownRightExit = createAnimatedIcon({
  name: 'CircleArrowDownRightExit',
  iconNode,
  ...ownMotion,
})
