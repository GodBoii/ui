import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-exclamation-point/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 8v4.5' }],
  ['path', { d: 'M12 15.5h.01' }],
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
]

/**
 * An alert in a square.
 */
export const SquareExclamationPoint = createAnimatedIcon({
  name: 'SquareExclamationPoint',
  iconNode,
  ...ownMotion,
})
