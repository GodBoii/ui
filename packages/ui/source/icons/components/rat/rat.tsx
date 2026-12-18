import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/rat/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 15c0-4 3-7 8-7 3 0 5 2 6 4l3 2-3 1c-1 2-3 3-6 3H8a4 4 0 0 1-4-3z' }],
  ['path', { d: 'M4 15c-2 0-2 2 0 3' }],
  ['path', { d: 'M15 10h.01' }],
]

/**
 * A rat.
 */
export const Rat = createAnimatedIcon({ name: 'Rat', iconNode, ...ownMotion })
