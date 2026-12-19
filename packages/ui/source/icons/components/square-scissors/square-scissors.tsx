import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-scissors/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 8.7, cy: 8.7, r: 1.65 }],
  ['circle', { cx: 8.7, cy: 15.3, r: 1.65 }],
  ['path', { d: 'M9.91 9.91L16.4 15.3' }],
  ['path', { d: 'M9.91 14.09L16.4 8.7' }],
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
]

/**
 * Cuts, in a square.
 */
export const SquareScissors = createAnimatedIcon({ name: 'SquareScissors', iconNode, ...ownMotion })
