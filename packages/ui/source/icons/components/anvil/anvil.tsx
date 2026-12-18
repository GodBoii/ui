import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/anvil/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 6h13a4 4 0 0 1-4 4H9a5 5 0 0 1-5-4z' }],
  ['path', { d: 'M9 10v4h6v-4' }],
  ['path', { d: 'M6 18a3 3 0 0 1 3-4h6a3 3 0 0 1 3 4z' }],
]

/**
 * An anvil.
 */
export const Anvil = createAnimatedIcon({ name: 'Anvil', iconNode, ...ownMotion })
