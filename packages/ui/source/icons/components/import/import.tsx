import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/import/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3v12' }],
  ['path', { d: 'M8 11l4 4 4-4' }],
  ['path', { d: 'M8 5H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3' }],
]

/**
 * Imports something.
 */
export const Import = createAnimatedIcon({ name: 'Import', iconNode, ...ownMotion })
