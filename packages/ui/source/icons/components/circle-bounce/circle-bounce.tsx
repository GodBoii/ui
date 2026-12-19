import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-bounce/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 9, r: 5 }],
  ['path', { d: 'M8 20h8' }],
]

/**
 * A bouncing ball.
 */
export const CircleBounce = createAnimatedIcon({ name: 'CircleBounce', iconNode, ...ownMotion })
