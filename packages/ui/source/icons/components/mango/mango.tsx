import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/mango/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M8 6c-4 1-6 5-5 9s5 6 9 6c5 0 9-4 9-9 0-3-2-6-5-6-3 0-4 2-8 0z' }],
  ['path', { d: 'M12 6c0-2 1-3 3-4' }],
]

/**
 * A mango.
 */
export const Mango = createAnimatedIcon({ name: 'Mango', iconNode, ...ownMotion })
