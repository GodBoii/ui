import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/stroke-line-cap-round/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 7h12a5 5 0 0 1 0 10H3' }],
  ['path', { d: 'M3 12h12' }],
  ['path', { d: 'M15 12h.01' }],
]

/**
 * A line that ends round.
 */
export const StrokeLineCapRound = createAnimatedIcon({
  name: 'StrokeLineCapRound',
  iconNode,
  ...ownMotion,
})
