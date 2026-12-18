import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-user-round/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['circle', { cx: 12, cy: 10, r: 3.5 }],
  ['path', { d: 'M6 21a6 6 0 0 1 12 0' }],
]

/**
 * A person in a square, shown in full.
 */
export const SquareUserRound = createAnimatedIcon({
  name: 'SquareUserRound',
  iconNode,
  ...ownMotion,
})
