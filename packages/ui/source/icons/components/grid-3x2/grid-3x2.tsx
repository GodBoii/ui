import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/grid-3x2/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M9 3v18M15 3v18' }],
  ['path', { d: 'M3 12h18' }],
]

/**
 * A grid of three by two.
 */
export const Grid3x2 = createAnimatedIcon({ name: 'Grid3x2', iconNode, ...ownMotion })
