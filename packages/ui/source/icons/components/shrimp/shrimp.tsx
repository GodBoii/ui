import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/shrimp/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7 4h7a6 6 0 0 1 0 12h-3a3 3 0 0 0 0 6' }],
  ['path', { d: 'M14 16l-2-12' }],
  ['path', { d: 'M10 11h8' }],
  ['path', { d: 'M3 7l4-3' }],
]

/**
 * A shrimp.
 */
export const Shrimp = createAnimatedIcon({ name: 'Shrimp', iconNode, ...ownMotion })
