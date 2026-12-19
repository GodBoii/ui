import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/book-headphones/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 5a2 2 0 0 1 2-2h12v14H7a2 2 0 0 0-2 2z' }],
  ['path', { d: 'M5 19a2 2 0 0 0 2 2h12v-4' }],
  ['path', { d: 'M10 12v-1.5a3 3 0 0 1 6 0V12' }],
  ['rect', { x: 9.5, y: 11.5, width: 1.5, height: 2.5, rx: 0.5 }],
  ['rect', { x: 15, y: 11.5, width: 1.5, height: 2.5, rx: 0.5 }],
]

/**
 * An audiobook to listen to.
 */
export const BookHeadphones = createAnimatedIcon({ name: 'BookHeadphones', iconNode, ...ownMotion })
