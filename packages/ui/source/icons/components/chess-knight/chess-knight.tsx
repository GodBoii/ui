import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/chess-knight/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M9 18c0-4 4-5 4-9l-3 2-3-1 4-5c3 0 6 3 6 8v5' }],
  ['path', { d: 'M7 18h11' }],
  ['path', { d: 'M6 21h12' }],
]

/**
 * A chess knight.
 */
export const ChessKnight = createAnimatedIcon({ name: 'ChessKnight', iconNode, ...ownMotion })
