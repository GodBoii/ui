import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/park/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 10h18' }],
  ['path', { d: 'M3 14h18' }],
  ['path', { d: 'M5 14v6M19 14v6' }],
  ['path', { d: 'M5 10V6M19 10V6' }],
]

/**
 * A park bench.
 */
export const Park = createAnimatedIcon({ name: 'Park', iconNode, ...ownMotion })
