import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-square/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['rect', { x: 8, y: 8, width: 8, height: 8, rx: 1 }],
]

/**
 * A box inside a box.
 */
export const SquareSquare = createAnimatedIcon({ name: 'SquareSquare', iconNode, ...ownMotion })
