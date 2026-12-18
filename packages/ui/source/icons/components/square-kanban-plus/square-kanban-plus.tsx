import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-kanban-plus/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M8 7v6' }],
  ['path', { d: 'M12 7v3' }],
  ['path', { d: 'M16 7v2' }],
  ['path', { d: 'M12 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v7' }],
  ['path', { d: 'M18 15v6' }],
  ['path', { d: 'M15 18h6' }],
]

/**
 * Adds to a board.
 */
export const SquareKanbanPlus = createAnimatedIcon({
  name: 'SquareKanbanPlus',
  iconNode,
  ...ownMotion,
})
