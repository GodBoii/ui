import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-divide/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M8 12h8' }],
  ['path', { d: 'M12 8h.01' }],
  ['path', { d: 'M12 16h.01' }],
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
]

/**
 * Divides, in a square.
 */
export const SquareDivide = createAnimatedIcon({ name: 'SquareDivide', iconNode, ...ownMotion })
