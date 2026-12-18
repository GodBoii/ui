import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/baseball/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M6 5.5c2 4 2 9 0 13' }],
  ['path', { d: 'M18 5.5c-2 4-2 9 0 13' }],
]

/**
 * A baseball.
 */
export const Baseball = createAnimatedIcon({ name: 'Baseball', iconNode, ...ownMotion })
