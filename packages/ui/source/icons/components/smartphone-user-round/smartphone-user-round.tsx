import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/smartphone-user-round/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 5, y: 2, width: 14, height: 20, rx: 2 }],
  ['circle', { cx: 12, cy: 10, r: 2.5 }],
  ['path', { d: 'M8.5 17a3.5 3.5 0 0 1 7 0' }],
]

/**
 * A phone account.
 */
export const SmartphoneUserRound = createAnimatedIcon({
  name: 'SmartphoneUserRound',
  iconNode,
  ...ownMotion,
})
