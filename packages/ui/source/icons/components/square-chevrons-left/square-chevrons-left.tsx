import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-chevrons-left/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M11.5 16L7.5 12L11.5 8' }],
  ['path', { d: 'M16 16L12 12L16 8' }],
]

/**
 * Goes far left, in a square.
 */
export const SquareChevronsLeft = createAnimatedIcon({
  name: 'SquareChevronsLeft',
  iconNode,
  ...ownMotion,
})
