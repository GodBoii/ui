import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/squares-subtract/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M15 9V4a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h5' }],
  ['rect', { x: 9, y: 9, width: 12, height: 12, rx: 1 }],
]

/**
 * Subtracts one shape from another.
 */
export const SquaresSubtract = createAnimatedIcon({
  name: 'SquaresSubtract',
  iconNode,
  ...ownMotion,
})
