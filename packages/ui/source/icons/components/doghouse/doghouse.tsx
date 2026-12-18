import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/doghouse/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M2 11l10-8 10 8' }],
  ['path', { d: 'M4 10v11h16V10' }],
  ['path', { d: 'M9 21v-5a3 3 0 0 1 6 0v5' }],
]

/**
 * A doghouse.
 */
export const Doghouse = createAnimatedIcon({ name: 'Doghouse', iconNode, ...ownMotion })
