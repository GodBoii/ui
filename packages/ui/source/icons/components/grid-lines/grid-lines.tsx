import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/grid-lines/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 8h18M3 16h18' }],
  ['path', { d: 'M8 3v18M16 3v18' }],
]

/**
 * Grid lines.
 */
export const GridLines = createAnimatedIcon({ name: 'GridLines', iconNode, ...ownMotion })
