import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/person-wheelchair-mobility/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 15, cy: 4, r: 2 }],
  ['path', { d: 'M10 9l3-1.5 3 2-2 4h4l-1 6' }],
  ['path', { d: 'M10 9l-2 2' }],
  ['path', { d: 'M6 12a5 5 0 1 0 7 6.5' }],
]

/**
 * A person moving in a wheelchair.
 */
export const PersonWheelchairMobility = createAnimatedIcon({
  name: 'PersonWheelchairMobility',
  iconNode,
  ...ownMotion,
})
