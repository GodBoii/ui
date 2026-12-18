import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/houses/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M2 11l5-4 5 4v9H2z' }],
  ['path', { d: 'M12 9l5-5 5 5v11H12' }],
  ['path', { d: 'M6 20v-4h2v4' }],
  ['path', { d: 'M16 20v-4h2v4' }],
]

/**
 * Houses.
 */
export const Houses = createAnimatedIcon({ name: 'Houses', iconNode, ...ownMotion })
