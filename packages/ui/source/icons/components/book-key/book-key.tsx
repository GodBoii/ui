import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/book-key/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 5a2 2 0 0 1 2-2h12v14H7a2 2 0 0 0-2 2z' }],
  ['path', { d: 'M5 19a2 2 0 0 0 2 2h12v-4' }],
  ['path', { d: 'M12.89 10.11L15.2 7.8' }],
  ['path', { d: 'M14.38 8.62L15.2 9.45' }],
  ['circle', { cx: 11.9, cy: 11.1, r: 1.38 }],
]

/**
 * A locked book.
 */
export const BookKey = createAnimatedIcon({ name: 'BookKey', iconNode, ...ownMotion })
