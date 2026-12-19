import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/chevrons-left-right-ellipsis/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7 7l-5 5 5 5' }],
  ['path', { d: 'M17 7l5 5-5 5' }],
  ['path', { d: 'M8 12h.01M12 12h.01M16 12h.01' }],
]

/**
 * Expands hidden content.
 */
export const ChevronsLeftRightEllipsis = createAnimatedIcon({
  name: 'ChevronsLeftRightEllipsis',
  iconNode,
  ...ownMotion,
})
