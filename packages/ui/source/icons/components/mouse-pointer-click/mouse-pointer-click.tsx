import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/mouse-pointer-click/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M9 8L20.2 14.4L15 15.84L13 20.8z' }],
  ['path', { d: 'M9 3v2' }],
  ['path', { d: 'M3 9h2' }],
  ['path', { d: 'M4.8 4.8l1.4 1.4' }],
]

/**
 * Clicks.
 */
export const MousePointerClick = createAnimatedIcon({
  name: 'MousePointerClick',
  iconNode,
  ...ownMotion,
})
