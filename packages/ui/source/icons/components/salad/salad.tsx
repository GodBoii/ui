import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/salad/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 12h18a9 9 0 0 1-18 0z' }],
  ['path', { d: 'M7 12c0-3 2-5 5-5' }],
  ['path', { d: 'M12 12c0-3 2-5 5-5' }],
  ['path', { d: 'M16 7l3-3' }],
]

/**
 * A salad.
 */
export const Salad = createAnimatedIcon({ name: 'Salad', iconNode, ...ownMotion })
