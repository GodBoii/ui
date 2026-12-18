import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/person-arms-spread/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 4, r: 2 }],
  ['path', { d: 'M12 8v7' }],
  ['path', { d: 'M5 8l7 2 7-2' }],
  ['path', { d: 'M9 21l3-6 3 6' }],
]

/**
 * A person with open arms.
 */
export const PersonArmsSpread = createAnimatedIcon({
  name: 'PersonArmsSpread',
  iconNode,
  ...ownMotion,
})
