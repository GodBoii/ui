import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/ribbon/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 13C9 10 8 7 9 4c1-2 5-2 6 0 1 3 0 6-3 9z' }],
  ['path', { d: 'M12 13l-5 8M12 13l5 8' }],
]

/**
 * A ribbon.
 */
export const Ribbon = createAnimatedIcon({ name: 'Ribbon', iconNode, ...ownMotion })
