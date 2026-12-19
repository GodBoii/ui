import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/face-slightly-smiling-plus/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M21 12a9 9 0 1 0-9 9' }],
  ['path', { d: 'M9 9.5h.01M15 9.5h.01' }],
  ['path', { d: 'M8 14c1 1.3 2.4 2 4 2' }],
  ['path', { d: 'M18 15L18 21' }],
  ['path', { d: 'M15 18L21 18' }],
]

/**
 * Adds a reaction.
 */
export const FaceSlightlySmilingPlus = createAnimatedIcon({
  name: 'FaceSlightlySmilingPlus',
  iconNode,
  ...ownMotion,
})
