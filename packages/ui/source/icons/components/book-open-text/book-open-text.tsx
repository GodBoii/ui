import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/book-open-text/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 7c-2-2-5-2.5-9-2v13c4-.5 7 0 9 2 2-2 5-2.5 9-2V5c-4-.5-7 0-9 2z' }],
  ['path', { d: 'M12 7v13' }],
  ['path', { d: 'M6 9h3' }],
  ['path', { d: 'M6 12h3' }],
  ['path', { d: 'M15 9h3' }],
  ['path', { d: 'M15 12h3' }],
]

/**
 * An open book with text.
 */
export const BookOpenText = createAnimatedIcon({ name: 'BookOpenText', iconNode, ...ownMotion })
