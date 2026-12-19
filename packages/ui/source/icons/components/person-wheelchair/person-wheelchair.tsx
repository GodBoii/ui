import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/person-wheelchair/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 9, cy: 4, r: 2 }],
  ['path', { d: 'M9 8v6h6l2 5h2' }],
  ['path', { d: 'M9 11h4' }],
  ['path', { d: 'M6 12a5 5 0 1 0 7 6.5' }],
]

/**
 * A person in a wheelchair.
 */
export const PersonWheelchair = createAnimatedIcon({
  name: 'PersonWheelchair',
  iconNode,
  ...ownMotion,
})
