import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/chevrons-down-up-offset/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7 19l5-5 5 5' }],
  ['path', { d: 'M7 3l5 5 5-5' }],
  ['path', { d: 'M4 11h16' }],
]

/**
 * Collapses, off center.
 */
export const ChevronsDownUpOffset = createAnimatedIcon({
  name: 'ChevronsDownUpOffset',
  iconNode,
  ...ownMotion,
})
