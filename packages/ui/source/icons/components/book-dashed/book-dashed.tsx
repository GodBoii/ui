import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/book-dashed/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 8V5a2 2 0 0 1 2-2h1' }],
  ['path', { d: 'M12 3h2' }],
  ['path', { d: 'M18 3h1v1' }],
  ['path', { d: 'M19 8v2' }],
  ['path', { d: 'M19 14v3h-1' }],
  ['path', { d: 'M14 17h-2' }],
  ['path', { d: 'M8 17H7a2 2 0 0 0-2 2' }],
  ['path', { d: 'M5 12v2' }],
  ['path', { d: 'M5 19a2 2 0 0 0 2 2h12v-4' }],
]

/**
 * A draft book.
 */
export const BookDashed = createAnimatedIcon({ name: 'BookDashed', iconNode, ...ownMotion })
