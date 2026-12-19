import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/chevrons-right-left-offset/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 7l5 5-5 5' }],
  ['path', { d: 'M21 7l-5 5 5 5' }],
  ['path', { d: 'M12 4v16' }],
]

/**
 * Collapses sideways.
 */
export const ChevronsRightLeftOffset = createAnimatedIcon({
  name: 'ChevronsRightLeftOffset',
  iconNode,
  ...ownMotion,
})
