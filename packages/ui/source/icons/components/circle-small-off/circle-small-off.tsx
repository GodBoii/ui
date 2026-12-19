import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-small-off/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 5 }],
  ['path', { d: 'M4 4l16 16' }],
]

/**
 * No small circle.
 */
export const CircleSmallOff = createAnimatedIcon({ name: 'CircleSmallOff', iconNode, ...ownMotion })
