import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/emirati-dirham/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M6 4v16h5a8 8 0 0 0 0-16z' }],
  ['path', { d: 'M3 10h13M3 14h13' }],
]

/**
 * The Emirati dirham.
 */
export const EmiratiDirham = createAnimatedIcon({ name: 'EmiratiDirham', iconNode, ...ownMotion })
