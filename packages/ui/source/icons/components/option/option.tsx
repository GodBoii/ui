import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/option/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 5h6l6 14h6' }],
  ['path', { d: 'M14 5h7' }],
]

/**
 * The option key.
 */
export const Option = createAnimatedIcon({ name: 'Option', iconNode, ...ownMotion })
