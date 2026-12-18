import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/stroke-line-join-bevel/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 21V8l4-4h13' }],
  ['path', { d: 'M9 21V9h12' }],
  ['path', { d: 'M6.5 21V6.5H21' }],
]

/**
 * Lines that meet in a cut corner.
 */
export const StrokeLineJoinBevel = createAnimatedIcon({
  name: 'StrokeLineJoinBevel',
  iconNode,
  ...ownMotion,
})
