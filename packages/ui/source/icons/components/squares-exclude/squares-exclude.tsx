import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/squares-exclude/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v5H9v6H4a1 1 0 0 1-1-1z' }],
  ['path', { d: 'M9 15v5a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V10a1 1 0 0 0-1-1h-5v6z' }],
]

/**
 * Excludes overlapping shapes.
 */
export const SquaresExclude = createAnimatedIcon({ name: 'SquaresExclude', iconNode, ...ownMotion })
