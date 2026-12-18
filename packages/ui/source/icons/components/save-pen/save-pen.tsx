import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/save-pen/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M11 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v4' }],
  ['path', { d: 'M7 3v5h8V3' }],
  ['path', { d: 'M7 21v-7h4' }],
  ['path', { d: 'M14 21L14.5 18.5L19.5 13.5A1.4 1.4 0 0 1 21.5 15.5L16.5 20.5z' }],
]

/**
 * Saves with a new name.
 */
export const SavePen = createAnimatedIcon({ name: 'SavePen', iconNode, ...ownMotion })
