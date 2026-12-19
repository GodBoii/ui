import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/chess-rook/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7 4v4h10V4' }],
  ['path', { d: 'M10 4v2M14 4v2' }],
  ['path', { d: 'M8.5 8l-1 10h9l-1-10' }],
  ['path', { d: 'M6 21h12' }],
]

/**
 * A chess rook.
 */
export const ChessRook = createAnimatedIcon({ name: 'ChessRook', iconNode, ...ownMotion })
