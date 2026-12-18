import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-function/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M8 17c2 0 2.5-1 3-3l1.5-5c.5-2 1-3 3-3' }],
  ['path', { d: 'M9.5 11h5' }],
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
]

/**
 * A function in a square.
 */
export const SquareFunction = createAnimatedIcon({ name: 'SquareFunction', iconNode, ...ownMotion })
