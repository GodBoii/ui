import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/save-plus/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M11 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v4' }],
  ['path', { d: 'M7 3v5h8V3' }],
  ['path', { d: 'M7 21v-7h4' }],
  ['path', { d: 'M18 15.2L18 20.8' }],
  ['path', { d: 'M15.2 18L20.8 18' }],
]

/**
 * Saves a new copy.
 */
export const SavePlus = createAnimatedIcon({ name: 'SavePlus', iconNode, ...ownMotion })
