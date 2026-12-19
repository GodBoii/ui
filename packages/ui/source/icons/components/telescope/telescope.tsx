import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/telescope/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 13l14-7 2 4-14 7z' }],
  ['path', { d: 'M10 13l-3 8M12 12l3 9' }],
  ['path', { d: 'M18 6l2-1 2 4-2 1' }],
]

/**
 * A telescope.
 */
export const Telescope = createAnimatedIcon({ name: 'Telescope', iconNode, ...ownMotion })
