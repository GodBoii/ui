import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/popcorn/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 9h14l-2 12H7z' }],
  ['path', { d: 'M9 9l1 12M15 9l-1 12' }],
  ['path', { d: 'M6 9a2.5 2.5 0 0 1 3-4 3 3 0 0 1 6 0 2.5 2.5 0 0 1 3 4' }],
]

/**
 * Popcorn.
 */
export const Popcorn = createAnimatedIcon({ name: 'Popcorn', iconNode, ...ownMotion })
