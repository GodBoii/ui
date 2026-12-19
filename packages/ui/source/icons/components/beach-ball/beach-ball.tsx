import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/beach-ball/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M3 12c3-2 6-3 9-3s6 1 9 3' }],
  ['path', { d: 'M12 3c-2 3-3 6-3 9' }],
  ['path', { d: 'M12 3c2 3 3 6 3 9' }],
]

/**
 * A beach ball.
 */
export const BeachBall = createAnimatedIcon({ name: 'BeachBall', iconNode, ...ownMotion })
