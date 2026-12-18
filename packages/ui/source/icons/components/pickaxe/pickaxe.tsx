import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/pickaxe/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 21l11-11' }],
  ['path', { d: 'M5 5c6-3 11-2 14 1s4 8 1 14' }],
  ['path', { d: 'M14 10l-4-4' }],
]

/**
 * A pickaxe.
 */
export const Pickaxe = createAnimatedIcon({ name: 'Pickaxe', iconNode, ...ownMotion })
