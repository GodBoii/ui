import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/rugby-ball/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['ellipse', { cx: 12, cy: 12, rx: 10, ry: 6 }],
  ['path', { d: 'M8 12h8M10 10v4M14 10v4' }],
]

/**
 * A rugby ball.
 */
export const RugbyBall = createAnimatedIcon({ name: 'RugbyBall', iconNode, ...ownMotion })
