import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/book-copy/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M8 4a2 2 0 0 1 2-2h11v13H10a2 2 0 0 0-2 2z' }],
  ['path', { d: 'M8 17a2 2 0 0 0 2 2h11v-4' }],
  ['path', { d: 'M5 6v13a3 3 0 0 0 3 3h10' }],
]

/**
 * A copy of a book.
 */
export const BookCopy = createAnimatedIcon({ name: 'BookCopy', iconNode, ...ownMotion })
