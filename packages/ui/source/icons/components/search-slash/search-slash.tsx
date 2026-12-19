import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/search-slash/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M18 11a7 7 0 1 0-7 7 7 7 0 0 0 7-7z' }],
  ['path', { d: 'm21 21-4.3-4.3' }],
  ['path', { d: 'M9 13l4-4' }],
]

/**
 * Search turned off.
 */
export const SearchSlash = createAnimatedIcon({ name: 'SearchSlash', iconNode, ...ownMotion })
