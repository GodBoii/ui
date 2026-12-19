import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/fence/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 21V7l2-3 2 3v14' }],
  ['path', { d: 'M15 21V7l2-3 2 3v14' }],
  ['path', { d: 'M3 11h18M3 17h18' }],
]

/**
 * A fence.
 */
export const Fence = createAnimatedIcon({ name: 'Fence', iconNode, ...ownMotion })
