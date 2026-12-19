import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-percent/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M15 9l-6 6' }],
  ['path', { d: 'M9.5 9.5h.01' }],
  ['path', { d: 'M14.5 14.5h.01' }],
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
]

/**
 * A percentage in a square.
 */
export const SquarePercent = createAnimatedIcon({ name: 'SquarePercent', iconNode, ...ownMotion })
