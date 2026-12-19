import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-activity/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M6.6 12L9 12L10.8 7.2L13.2 16.8L15 12L17.4 12' }],
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
]

/**
 * A pulse in a square.
 */
export const SquareActivity = createAnimatedIcon({ name: 'SquareActivity', iconNode, ...ownMotion })
