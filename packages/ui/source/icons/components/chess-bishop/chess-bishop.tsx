import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/chess-bishop/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 4c2.5 2 4 4 4 6a4 4 0 0 1-8 0c0-2 1.5-4 4-6z' }],
  ['path', { d: 'M13.5 7l-2 2' }],
  ['path', { d: 'M10 14l-1 4h6l-1-4' }],
  ['path', { d: 'M12 2h.01' }],
  ['path', { d: 'M6 21h12' }],
]

/**
 * A chess bishop.
 */
export const ChessBishop = createAnimatedIcon({ name: 'ChessBishop', iconNode, ...ownMotion })
