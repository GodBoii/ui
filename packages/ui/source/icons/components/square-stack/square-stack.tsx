import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-stack/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 10V5a2 2 0 0 1 2-2h5' }],
  ['path', { d: 'M8 15v-5a2 2 0 0 1 2-2h5' }],
  ['rect', { x: 13, y: 13, width: 8, height: 8, rx: 2 }],
]

/**
 * A stack of boxes.
 */
export const SquareStack = createAnimatedIcon({ name: 'SquareStack', iconNode, ...ownMotion })
