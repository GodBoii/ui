import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/book-up-2/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M10 3H7a2 2 0 0 0-2 2v14' }],
  ['path', { d: 'M5 19a2 2 0 0 1 2-2h12V3h-3' }],
  ['path', { d: 'M5 19a2 2 0 0 0 2 2h12v-4' }],
  ['path', { d: 'M13 13V2' }],
  ['path', { d: 'M10 5l3-3 3 3' }],
]

/**
 * Takes something out of a book.
 */
export const BookUp2 = createAnimatedIcon({ name: 'BookUp2', iconNode, ...ownMotion })
