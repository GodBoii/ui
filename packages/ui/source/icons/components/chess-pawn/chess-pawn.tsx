import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/chess-pawn/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 7, r: 3 }],
  ['path', { d: 'M9.5 18l1-8h3l1 8' }],
  ['path', { d: 'M8 18h8' }],
  ['path', { d: 'M6 21h12' }],
]

/**
 * A chess pawn.
 */
export const ChessPawn = createAnimatedIcon({ name: 'ChessPawn', iconNode, ...ownMotion })
