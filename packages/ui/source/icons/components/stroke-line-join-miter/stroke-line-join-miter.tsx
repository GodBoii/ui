import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/stroke-line-join-miter/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 21V4h17' }],
  ['path', { d: 'M9 21V9h12' }],
  ['path', { d: 'M6.5 21V6.5H21' }],
]

/**
 * Lines that meet in a sharp corner.
 */
export const StrokeLineJoinMiter = createAnimatedIcon({
  name: 'StrokeLineJoinMiter',
  iconNode,
  ...ownMotion,
})
