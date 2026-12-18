import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circuit-board/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M11 9h4a2 2 0 0 0 2-2V3' }],
  ['path', { d: 'M7 21v-4a2 2 0 0 1 2-2h4' }],
  ['circle', { cx: 9, cy: 9, r: 2 }],
  ['circle', { cx: 15, cy: 15, r: 2 }],
]

/**
 * A circuit board.
 */
export const CircuitBoard = createAnimatedIcon({ name: 'CircuitBoard', iconNode, ...ownMotion })
