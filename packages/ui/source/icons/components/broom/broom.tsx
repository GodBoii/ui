import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/broom/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M19 3l-7 7' }],
  ['path', { d: 'M10 8l6 6' }],
  ['path', { d: 'M10 8c-3 1-6 4-6 7 0 2 1 4 2 5 3 0 6-2 8-5' }],
]

/**
 * A broom.
 */
export const Broom = createAnimatedIcon({ name: 'Broom', iconNode, ...ownMotion })
