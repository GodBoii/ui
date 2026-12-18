import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/disc-3/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['circle', { cx: 12, cy: 12, r: 2 }],
  ['path', { d: 'M6 12a6 6 0 0 1 6-6' }],
  ['path', { d: 'M18 12a6 6 0 0 1-6 6' }],
]

/**
 * A disc with shine.
 */
export const Disc3 = createAnimatedIcon({ name: 'Disc3', iconNode, ...ownMotion })
