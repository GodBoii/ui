import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/hammer-ball-peen/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M14 3l7 7' }],
  ['path', { d: 'M16 5l-3 3 3 3 3-3' }],
  ['path', { d: 'M13 8L3 18l3 3 10-10' }],
  ['circle', { cx: 19.5, cy: 3.5, r: 1.5 }],
]

/**
 * A ball peen hammer.
 */
export const HammerBallPeen = createAnimatedIcon({ name: 'HammerBallPeen', iconNode, ...ownMotion })
