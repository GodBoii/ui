import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/person-sitting/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 10, cy: 4, r: 2 }],
  ['path', { d: 'M10 8v6h5l2 7' }],
  ['path', { d: 'M10 10.5l4 1.5' }],
  ['path', { d: 'M6 11v10' }],
  ['path', { d: 'M6 17h7' }],
]

/**
 * A person sitting.
 */
export const PersonSitting = createAnimatedIcon({ name: 'PersonSitting', iconNode, ...ownMotion })
