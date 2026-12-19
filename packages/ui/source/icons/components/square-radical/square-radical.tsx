import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-radical/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7 12h2l2 5 4-10h2' }],
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
]

/**
 * A square root in a square.
 */
export const SquareRadical = createAnimatedIcon({ name: 'SquareRadical', iconNode, ...ownMotion })
