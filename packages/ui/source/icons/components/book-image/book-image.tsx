import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/book-image/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 5a2 2 0 0 1 2-2h12v14H7a2 2 0 0 0-2 2z' }],
  ['path', { d: 'M5 19a2 2 0 0 0 2 2h12v-4' }],
  ['path', { d: 'M9 13l3-3 2 2 1-1 2 2' }],
  ['circle', { cx: 15, cy: 7, r: 1 }],
]

/**
 * A picture book.
 */
export const BookImage = createAnimatedIcon({ name: 'BookImage', iconNode, ...ownMotion })
