import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/guitar/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M14 10l6-6' }],
  ['path', { d: 'M18 2l4 4' }],
  ['path', { d: 'M10 9c-3-1-6 1-6 4 0 2-2 3-2 5s2 4 4 4 3-2 5-2c3 0 5-3 4-6' }],
  ['circle', { cx: 10, cy: 14, r: 1.5 }],
]

/**
 * A guitar.
 */
export const Guitar = createAnimatedIcon({ name: 'Guitar', iconNode, ...ownMotion })
