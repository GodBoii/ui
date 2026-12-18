import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-arrow-down-left-exit/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M13 11L3 21' }],
  ['path', { d: 'M8 21L3 21L3 16' }],
  ['path', { d: 'M3.14 13.56A9 9 0 1 1 10.44 20.86' }],
]

/**
 * Leaves the circle, going down and left.
 */
export const CircleArrowDownLeftExit = createAnimatedIcon({
  name: 'CircleArrowDownLeftExit',
  iconNode,
  ...ownMotion,
})
