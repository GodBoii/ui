import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/table-tennis/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 10, cy: 10, r: 6 }],
  ['circle', { cx: 19, cy: 5, r: 2 }],
  ['path', { d: 'M14.5 14.5l5 5' }],
]

/**
 * A table tennis paddle and ball.
 */
export const TableTennis = createAnimatedIcon({ name: 'TableTennis', iconNode, ...ownMotion })
