import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/book-open-check/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 7c-2-2-5-2.5-9-2v13c4-.5 7 0 9 2 2-2 5-2.5 9-2V5c-4-.5-7 0-9 2z' }],
  ['path', { d: 'M12 7v13' }],
  ['path', { d: 'M14.75 11L16 12.25L18.5 9.75' }],
]

/**
 * A finished book.
 */
export const BookOpenCheck = createAnimatedIcon({ name: 'BookOpenCheck', iconNode, ...ownMotion })
