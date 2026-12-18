import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/search-sparkles/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M18 11a7 7 0 1 0-7 7 7 7 0 0 0 7-7z' }],
  ['path', { d: 'm21 21-4.3-4.3' }],
  [
    'path',
    {
      d: 'M11 7.4C11.2 9.4 12.6 10.8 14.6 11C12.6 11.2 11.2 12.6 11 14.6C10.8 12.6 9.4 11.2 7.4 11C9.4 10.8 10.8 9.4 11 7.4z',
    },
  ],
]

/**
 * Searches with help.
 */
export const SearchSparkles = createAnimatedIcon({ name: 'SearchSparkles', iconNode, ...ownMotion })
