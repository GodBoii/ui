import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/astroid/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3c0 5 4 9 9 9-5 0-9 4-9 9 0-5-4-9-9-9 5 0 9-4 9-9z' }],
]

/**
 * A star with curved sides.
 */
export const Astroid = createAnimatedIcon({ name: 'Astroid', iconNode, ...ownMotion })
