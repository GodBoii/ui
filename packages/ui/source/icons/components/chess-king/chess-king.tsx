import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/chess-king/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 2v5' }],
  ['path', { d: 'M10 4h4' }],
  ['path', { d: 'M8 9h8l-1.5 9h-5z' }],
  ['path', { d: 'M6 21h12' }],
]

/**
 * A chess king.
 */
export const ChessKing = createAnimatedIcon({ name: 'ChessKing', iconNode, ...ownMotion })
