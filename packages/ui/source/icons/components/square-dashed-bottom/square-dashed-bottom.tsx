import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-dashed-bottom/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 21a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2' }],
  ['path', { d: 'M9 21h1' }],
  ['path', { d: 'M14 21h1' }],
]

/**
 * A box with a dashed bottom edge.
 */
export const SquareDashedBottom = createAnimatedIcon({
  name: 'SquareDashedBottom',
  iconNode,
  ...ownMotion,
})
