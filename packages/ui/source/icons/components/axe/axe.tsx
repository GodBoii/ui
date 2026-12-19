import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/axe/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M14 10L4 20' }],
  ['path', { d: 'M13 5l2-2 6 6-2 2c-2 0-3-1-4-2s-2-2-2-4z' }],
]

/**
 * An axe.
 */
export const Axe = createAnimatedIcon({ name: 'Axe', iconNode, ...ownMotion })
