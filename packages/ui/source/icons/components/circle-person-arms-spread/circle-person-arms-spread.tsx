import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-person-arms-spread/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['circle', { cx: 12, cy: 7.5, r: 1.5 }],
  ['path', { d: 'M7 10.5l5 1.5 5-1.5' }],
  ['path', { d: 'M12 12v2.5l-2.5 3.5' }],
  ['path', { d: 'M12 14.5l2.5 3.5' }],
]

/**
 * A person with open arms.
 */
export const CirclePersonArmsSpread = createAnimatedIcon({
  name: 'CirclePersonArmsSpread',
  iconNode,
  ...ownMotion,
})
