import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/test-tube-diagonal/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M14 3l7 7' }],
  ['path', { d: 'M15 4L5 14a3 3 0 0 0 5 5L20 9' }],
  ['path', { d: 'M9 10h7' }],
]

/**
 * A tilted test tube.
 */
export const TestTubeDiagonal = createAnimatedIcon({
  name: 'TestTubeDiagonal',
  iconNode,
  ...ownMotion,
})
