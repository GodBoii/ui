import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/mouse-pointer-ban/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'm5 3 14 8-6.5 1.8L10 19z' }],
  ['path', { d: 'M15.5 15.5l5 5' }],
  ['circle', { cx: 18, cy: 18, r: 3.5 }],
]

/**
 * A click that is not allowed.
 */
export const MousePointerBan = createAnimatedIcon({
  name: 'MousePointerBan',
  iconNode,
  ...ownMotion,
})
