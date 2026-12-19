import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/chess-queen/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M6 8l2 10h8l2-10-4 3-2-5-2 5z' }],
  ['path', { d: 'M6 6h.01M12 4h.01M18 6h.01' }],
  ['path', { d: 'M6 21h12' }],
]

/**
 * A chess queen.
 */
export const ChessQueen = createAnimatedIcon({ name: 'ChessQueen', iconNode, ...ownMotion })
