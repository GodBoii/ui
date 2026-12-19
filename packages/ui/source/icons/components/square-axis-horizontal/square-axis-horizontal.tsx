import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-axis-horizontal/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 10V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5' }],
  ['path', { d: 'M3 14v5a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5' }],
  ['path', { d: 'M2 12h20' }],
]

/**
 * A box cut by a horizontal axis.
 */
export const SquareAxisHorizontal = createAnimatedIcon({
  name: 'SquareAxisHorizontal',
  iconNode,
  ...ownMotion,
})
