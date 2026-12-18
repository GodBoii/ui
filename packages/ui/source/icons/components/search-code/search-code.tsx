import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/search-code/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M18 11a7 7 0 1 0-7 7 7 7 0 0 0 7-7z' }],
  ['path', { d: 'm21 21-4.3-4.3' }],
  ['path', { d: 'M9.9 9.35L8.25 11L9.9 12.65' }],
  ['path', { d: 'M12.1 9.35L13.75 11L12.1 12.65' }],
]

/**
 * Searches code.
 */
export const SearchCode = createAnimatedIcon({ name: 'SearchCode', iconNode, ...ownMotion })
