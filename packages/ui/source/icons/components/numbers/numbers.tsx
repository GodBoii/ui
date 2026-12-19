import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/numbers/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 8l3-2v12' }],
  ['path', { d: 'M10 9a3 3 0 0 1 6 0c0 3-6 5-6 9h6' }],
  ['path', { d: 'M18 6h4l-2 4a3 3 0 1 1-2 5' }],
]

/**
 * Numbers.
 */
export const Numbers = createAnimatedIcon({ name: 'Numbers', iconNode, ...ownMotion })
