import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/mountain-snow/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M2 20L9 6l4 8 3-5 6 11z' }],
  ['path', { d: 'M6.5 11l2.5 2 2.5-2' }],
  ['path', { d: 'M14 13l2 1 1.5-1.5' }],
]

/**
 * A snowy mountain.
 */
export const MountainSnow = createAnimatedIcon({ name: 'MountainSnow', iconNode, ...ownMotion })
