import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-axis-dashed-horizontal/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 10V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5' }],
  ['path', { d: 'M3 14v5a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5' }],
  ['path', { d: 'M3 12h2M8 12h2M14 12h2M19 12h2' }],
]

/**
 * A box cut by a horizontal axis, dashed.
 */
export const SquareAxisDashedHorizontal = createAnimatedIcon({
  name: 'SquareAxisDashedHorizontal',
  iconNode,
  ...ownMotion,
})
