import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/warehouse-waves/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 10l9-6 9 6v5H3z' }],
  ['path', { d: 'M8 15v-4h8v4' }],
  ['path', { d: 'M2 19c2-2 4-2 5 0s3 2 5 0 3-2 5 0 3 2 5 0' }],
]

/**
 * A warehouse by the sea.
 */
export const WarehouseWaves = createAnimatedIcon({ name: 'WarehouseWaves', iconNode, ...ownMotion })
