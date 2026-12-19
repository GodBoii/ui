import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-bottom-dashed-scissors/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 8.7, cy: 7.7, r: 1.65 }],
  ['circle', { cx: 8.7, cy: 14.3, r: 1.65 }],
  ['path', { d: 'M9.91 8.91L16.4 14.3' }],
  ['path', { d: 'M9.91 13.09L16.4 7.7' }],
  ['path', { d: 'M5 21a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2' }],
  ['path', { d: 'M9 21h1' }],
  ['path', { d: 'M14 21h1' }],
]

/**
 * Cuts along a dashed edge.
 */
export const SquareBottomDashedScissors = createAnimatedIcon({
  name: 'SquareBottomDashedScissors',
  iconNode,
  ...ownMotion,
})
