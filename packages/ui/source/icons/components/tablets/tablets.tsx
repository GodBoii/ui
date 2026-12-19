import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/tablets/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 7, cy: 7, r: 4 }],
  ['circle', { cx: 17, cy: 17, r: 4 }],
  ['path', { d: 'M4 10l6-6' }],
  ['path', { d: 'M14 14l6 6' }],
]

/**
 * Tablets.
 */
export const Tablets = createAnimatedIcon({ name: 'Tablets', iconNode, ...ownMotion })
