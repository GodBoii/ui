import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/beef/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M15 4a6 6 0 0 1 5 9l-6 6a5 5 0 0 1-7-1c-2-3-2-6 0-8l4-4a6 6 0 0 1 4-2z' }],
  ['path', { d: 'M6 18l-3 3' }],
  ['circle', { cx: 15, cy: 9, r: 2 }],
]

/**
 * A cut of meat.
 */
export const Beef = createAnimatedIcon({ name: 'Beef', iconNode, ...ownMotion })
