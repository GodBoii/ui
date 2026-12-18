import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/grip/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01' }],
  ['path', { d: 'M3 6h.01M21 6h.01' }],
  ['path', { d: 'M3 18h.01M21 18h.01' }],
]

/**
 * A grip to drag.
 */
export const Grip = createAnimatedIcon({ name: 'Grip', iconNode, ...ownMotion })
