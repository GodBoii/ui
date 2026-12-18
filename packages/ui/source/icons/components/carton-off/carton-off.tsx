import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/carton-off/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M8 2h8v4l3 4v11a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V10l3-4z' }],
  ['path', { d: 'M5 10h14' }],
  ['path', { d: 'M8 6h8' }],
  ['path', { d: 'M2 2l20 20' }],
]

/**
 * No dairy.
 */
export const CartonOff = createAnimatedIcon({ name: 'CartonOff', iconNode, ...ownMotion })
