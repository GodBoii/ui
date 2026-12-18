import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/shelving-unit/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 3v18M20 3v18' }],
  ['path', { d: 'M4 9h16M4 15h16M4 21h16' }],
  ['rect', { x: 7, y: 5, width: 3, height: 4, rx: 0.5 }],
  ['rect', { x: 13, y: 11, width: 4, height: 4, rx: 0.5 }],
]

/**
 * Shelves.
 */
export const ShelvingUnit = createAnimatedIcon({ name: 'ShelvingUnit', iconNode, ...ownMotion })
