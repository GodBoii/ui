import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-off/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M4 4l16 16' }],
]

/**
 * No circle.
 */
export const CircleOff = createAnimatedIcon({ name: 'CircleOff', iconNode, ...ownMotion })
