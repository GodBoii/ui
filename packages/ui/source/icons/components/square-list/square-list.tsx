import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-list/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M9.9 8.4L16.5 8.4' }],
  ['path', { d: 'M9.9 12L16.5 12' }],
  ['path', { d: 'M9.9 15.6L16.5 15.6' }],
  ['path', { d: 'M7.2 8.4L7.21 8.4' }],
  ['path', { d: 'M7.2 12L7.21 12' }],
  ['path', { d: 'M7.2 15.6L7.21 15.6' }],
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
]

/**
 * A list in a square.
 */
export const SquareList = createAnimatedIcon({ name: 'SquareList', iconNode, ...ownMotion })
