import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-mouse-pointer/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M13 13L20.7 17.4L17.12 18.39L15.75 21.8z' }],
  ['path', { d: 'M21 11V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6' }],
]

/**
 * Clicks on a box.
 */
export const SquareMousePointer = createAnimatedIcon({
  name: 'SquareMousePointer',
  iconNode,
  ...ownMotion,
})
