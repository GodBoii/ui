import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/sandwich/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 10l9-6 9 6z' }],
  ['path', { d: 'M3 14h18' }],
  ['path', { d: 'M4 18h16' }],
  ['path', { d: 'M3 10c2 1 4 3 6 3s4-2 6-2 4 2 6 1' }],
]

/**
 * A sandwich.
 */
export const Sandwich = createAnimatedIcon({ name: 'Sandwich', iconNode, ...ownMotion })
