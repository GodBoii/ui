import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-stop/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['rect', { x: 9, y: 9, width: 6, height: 6, rx: 1 }],
]

/**
 * Stops, in a square.
 */
export const SquareStop = createAnimatedIcon({ name: 'SquareStop', iconNode, ...ownMotion })
