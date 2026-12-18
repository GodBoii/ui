import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/book-audio/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 5a2 2 0 0 1 2-2h12v14H7a2 2 0 0 0-2 2z' }],
  ['path', { d: 'M5 19a2 2 0 0 0 2 2h12v-4' }],
  ['path', { d: 'M10 9v2' }],
  ['path', { d: 'M13 7v6' }],
  ['path', { d: 'M16 9v2' }],
]

/**
 * An audiobook.
 */
export const BookAudio = createAnimatedIcon({ name: 'BookAudio', iconNode, ...ownMotion })
