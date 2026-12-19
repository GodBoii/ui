import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/variable/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M8 21s-4-3-4-9 4-9 4-9' }],
  ['path', { d: 'M16 3s4 3 4 9-4 9-4 9' }],
  ['path', { d: 'M15 9l-6 6' }],
  ['path', { d: 'M9 9l6 6' }],
]

/**
 * A variable.
 */
export const Variable = createAnimatedIcon({ name: 'Variable', iconNode, ...ownMotion })
