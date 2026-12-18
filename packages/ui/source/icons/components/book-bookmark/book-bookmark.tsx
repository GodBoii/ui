import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/book-bookmark/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 5a2 2 0 0 1 2-2h12v14H7a2 2 0 0 0-2 2z' }],
  ['path', { d: 'M5 19a2 2 0 0 0 2 2h12v-4' }],
  ['path', { d: 'M10 3v7l2-1.5 2 1.5V3' }],
]

/**
 * A book with a bookmark.
 */
export const BookBookmark = createAnimatedIcon({ name: 'BookBookmark', iconNode, ...ownMotion })
