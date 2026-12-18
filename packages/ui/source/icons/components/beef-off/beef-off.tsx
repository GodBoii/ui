import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/beef-off/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M15 4a6 6 0 0 1 5 9l-6 6a5 5 0 0 1-7-1c-2-3-2-6 0-8l4-4a6 6 0 0 1 4-2z' }],
  ['path', { d: 'M6 18l-3 3' }],
  ['path', { d: 'M2 2l20 20' }],
  ['circle', { cx: 15, cy: 9, r: 2 }],
]

/**
 * No meat.
 */
export const BeefOff = createAnimatedIcon({ name: 'BeefOff', iconNode, ...ownMotion })
