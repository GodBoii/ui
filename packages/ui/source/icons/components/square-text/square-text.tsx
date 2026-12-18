import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-text/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7 8h10' }],
  ['path', { d: 'M7 12h10' }],
  ['path', { d: 'M7 16h6' }],
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
]

/**
 * Text in a square.
 */
export const SquareText = createAnimatedIcon({ name: 'SquareText', iconNode, ...ownMotion })
