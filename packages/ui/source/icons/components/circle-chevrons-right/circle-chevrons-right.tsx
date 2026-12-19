import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-chevrons-right/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M12.5 8L16.5 12L12.5 16' }],
  ['path', { d: 'M8 8L12 12L8 16' }],
]

/**
 * Goes far right, in a circle.
 */
export const CircleChevronsRight = createAnimatedIcon({
  name: 'CircleChevronsRight',
  iconNode,
  ...ownMotion,
})
