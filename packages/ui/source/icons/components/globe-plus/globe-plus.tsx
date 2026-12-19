import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/globe-plus/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 21a9 9 0 1 1 9-9' }],
  ['path', { d: 'M3 12h12' }],
  ['path', { d: 'M12 3c3 2.5 4 5.5 4 9' }],
  ['path', { d: 'M12 21c-3-2.5-4-5.5-4-9s1-6.5 4-9' }],
  ['path', { d: 'M18 15.2L18 20.8' }],
  ['path', { d: 'M15.2 18L20.8 18' }],
]

/**
 * Adds a site or a region.
 */
export const GlobePlus = createAnimatedIcon({ name: 'GlobePlus', iconNode, ...ownMotion })
