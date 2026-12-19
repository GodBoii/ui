import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/rabbit/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M10 9c-1-3-1-6 1-7 1 2 1 5 1 7' }],
  ['path', { d: 'M13 9c1-3 2-6 4-6 0 3-1 5-2 7' }],
  ['path', { d: 'M6 15a6 6 0 0 1 12 0c0 3-2 6-6 6s-6-3-6-6z' }],
  ['path', { d: 'M10 14h.01M14 14h.01' }],
]

/**
 * A rabbit.
 */
export const Rabbit = createAnimatedIcon({ name: 'Rabbit', iconNode, ...ownMotion })
