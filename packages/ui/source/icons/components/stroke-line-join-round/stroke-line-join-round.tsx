import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/stroke-line-join-round/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 21V9a5 5 0 0 1 5-5h12' }],
  ['path', { d: 'M9 21V9h12' }],
  ['path', { d: 'M6.5 21V6.5H21' }],
]

/**
 * Lines that meet in a round corner.
 */
export const StrokeLineJoinRound = createAnimatedIcon({
  name: 'StrokeLineJoinRound',
  iconNode,
  ...ownMotion,
})
