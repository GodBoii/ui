import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-pile/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 7, r: 2 }],
  ['circle', { cx: 9, cy: 12, r: 2 }],
  ['circle', { cx: 15, cy: 12, r: 2 }],
  ['circle', { cx: 6, cy: 17, r: 2 }],
  ['circle', { cx: 12, cy: 17, r: 2 }],
  ['circle', { cx: 18, cy: 17, r: 2 }],
]

/**
 * A pile of balls.
 */
export const CirclePile = createAnimatedIcon({ name: 'CirclePile', iconNode, ...ownMotion })
