import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/golf-ball/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 9, r: 6 }],
  ['path', { d: 'M10 7h.01M14 7h.01M12 10h.01' }],
  ['path', { d: 'M10 15l1 4h2l1-4' }],
  ['path', { d: 'M8 21h8' }],
]

/**
 * A golf ball on a tee.
 */
export const GolfBall = createAnimatedIcon({ name: 'GolfBall', iconNode, ...ownMotion })
