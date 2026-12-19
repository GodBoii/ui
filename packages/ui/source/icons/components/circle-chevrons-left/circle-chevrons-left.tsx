import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-chevrons-left/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M11.5 16L7.5 12L11.5 8' }],
  ['path', { d: 'M16 16L12 12L16 8' }],
]

/**
 * Goes far left, in a circle.
 */
export const CircleChevronsLeft = createAnimatedIcon({
  name: 'CircleChevronsLeft',
  iconNode,
  ...ownMotion,
})
