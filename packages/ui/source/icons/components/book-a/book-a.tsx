import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/book-a/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 5a2 2 0 0 1 2-2h12v14H7a2 2 0 0 0-2 2z' }],
  ['path', { d: 'M5 19a2 2 0 0 0 2 2h12v-4' }],
  ['path', { d: 'M10.8 13.08L13 6.92L15.2 13.08M11.68 10.88L14.32 10.88' }],
]

/**
 * A book of words.
 */
export const BookA = createAnimatedIcon({ name: 'BookA', iconNode, ...ownMotion })
