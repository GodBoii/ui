import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/paper-bag/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M6 7h12l2 14H4z' }],
  ['path', { d: 'M9 7l1-4h4l1 4' }],
  ['path', { d: 'M9 11v2M15 11v2' }],
]

/**
 * A paper bag.
 */
export const PaperBag = createAnimatedIcon({ name: 'PaperBag', iconNode, ...ownMotion })
