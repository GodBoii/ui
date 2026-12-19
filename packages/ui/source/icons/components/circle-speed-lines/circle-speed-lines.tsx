import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-speed-lines/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 15, cy: 12, r: 6 }],
  ['path', { d: 'M3 9h3' }],
  ['path', { d: 'M2 12h4' }],
  ['path', { d: 'M4 15h2' }],
]

/**
 * A fast moving ball.
 */
export const CircleSpeedLines = createAnimatedIcon({
  name: 'CircleSpeedLines',
  iconNode,
  ...ownMotion,
})
