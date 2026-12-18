import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/house-crack-ground/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 11l9-8 9 8v8H3z' }],
  ['path', { d: 'M12 11l-1 3 2 2-1 3' }],
  ['path', { d: 'M2 21h5l2 1 2-1h11' }],
]

/**
 * A house damaged by an earthquake.
 */
export const HouseCrackGround = createAnimatedIcon({
  name: 'HouseCrackGround',
  iconNode,
  ...ownMotion,
})
