import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/motorbike/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 5, cy: 17, r: 3 }],
  ['circle', { cx: 19, cy: 17, r: 3 }],
  ['path', { d: 'M8 17h5l3-6h3' }],
  ['path', { d: 'M15 6h3l1 5' }],
  ['path', { d: 'M6 12h6l2 3' }],
]

/**
 * A motorbike.
 */
export const Motorbike = createAnimatedIcon({ name: 'Motorbike', iconNode, ...ownMotion })
