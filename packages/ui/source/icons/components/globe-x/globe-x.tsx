import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/globe-x/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 21a9 9 0 1 1 9-9' }],
  ['path', { d: 'M3 12h12' }],
  ['path', { d: 'M12 3c3 2.5 4 5.5 4 9' }],
  ['path', { d: 'M12 21c-3-2.5-4-5.5-4-9s1-6.5 4-9' }],
  ['path', { d: 'M15.9 15.9L20.1 20.1' }],
  ['path', { d: 'M20.1 15.9L15.9 20.1' }],
]

/**
 * Removes a site or a region.
 */
export const GlobeX = createAnimatedIcon({ name: 'GlobeX', iconNode, ...ownMotion })
