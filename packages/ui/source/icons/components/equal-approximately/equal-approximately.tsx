import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/equal-approximately/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 9.5c1.5-1.5 3-1.5 4.7 0s3.1 1.5 4.6 0 3.2-1.5 4.7 0' }],
  ['path', { d: 'M5 15.5c1.5-1.5 3-1.5 4.7 0s3.1 1.5 4.6 0 3.2-1.5 4.7 0' }],
]

/**
 * About equal.
 */
export const EqualApproximately = createAnimatedIcon({
  name: 'EqualApproximately',
  iconNode,
  ...ownMotion,
})
