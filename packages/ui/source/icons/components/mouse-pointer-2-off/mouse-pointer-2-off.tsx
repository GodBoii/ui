import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/mouse-pointer-2-off/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 4l7 17 2.5-7.5L21 11z' }],
  ['path', { d: 'M2 2l20 20' }],
]

/**
 * No cursor.
 */
export const MousePointer2Off = createAnimatedIcon({
  name: 'MousePointer2Off',
  iconNode,
  ...ownMotion,
})
