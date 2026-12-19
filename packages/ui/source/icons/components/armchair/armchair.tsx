import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/armchair/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M6 10V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v4' }],
  ['path', { d: 'M4 10a2 2 0 0 1 2 2v2h12v-2a2 2 0 0 1 4 0v5H2v-5a2 2 0 0 1 2-2z' }],
  ['path', { d: 'M5 17v3' }],
  ['path', { d: 'M19 17v3' }],
]

/**
 * An armchair.
 */
export const Armchair = createAnimatedIcon({ name: 'Armchair', iconNode, ...ownMotion })
