import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circles-small/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 7, r: 3 }],
  ['circle', { cx: 7, cy: 16, r: 3 }],
  ['circle', { cx: 17, cy: 16, r: 3 }],
]

/**
 * A few small circles.
 */
export const CirclesSmall = createAnimatedIcon({ name: 'CirclesSmall', iconNode, ...ownMotion })
