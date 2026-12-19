import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/equal-not/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 9h14' }],
  ['path', { d: 'M5 15h14' }],
  ['path', { d: 'M17 5L7 19' }],
]

/**
 * Not equal.
 */
export const EqualNot = createAnimatedIcon({ name: 'EqualNot', iconNode, ...ownMotion })
