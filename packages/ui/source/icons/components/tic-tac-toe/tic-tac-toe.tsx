import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/tic-tac-toe/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M9 3v18M15 3v18M3 9h18M3 15h18' }],
  ['path', { d: 'M4 4l3 3M7 4L4 7' }],
  ['circle', { cx: 18, cy: 18, r: 1.5 }],
]

/**
 * A game of tic-tac-toe.
 */
export const TicTacToe = createAnimatedIcon({ name: 'TicTacToe', iconNode, ...ownMotion })
