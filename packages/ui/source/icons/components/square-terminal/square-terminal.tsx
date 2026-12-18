import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-terminal/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7.6 13.75L10.9 11L7.6 8.25' }],
  ['path', { d: 'M12 14.85L16.4 14.85' }],
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
]

/**
 * A command prompt in a square.
 */
export const SquareTerminal = createAnimatedIcon({ name: 'SquareTerminal', iconNode, ...ownMotion })
