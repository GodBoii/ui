import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/spell-check-2/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 14l4-10 4 10M4.2 11h5.6' }],
  ['path', { d: 'M14 16l2.5 2.5L21 14' }],
  ['path', { d: 'M3 20c1-1 2-1 3 0s2 1 3 0 2-1 3 0' }],
]

/**
 * Checks spelling.
 */
export const SpellCheck2 = createAnimatedIcon({ name: 'SpellCheck2', iconNode, ...ownMotion })
