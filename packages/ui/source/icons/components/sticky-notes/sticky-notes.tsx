import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/sticky-notes/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M17 3H5a2 2 0 0 0-2 2v12' }],
  ['path', { d: 'M7 7h14v9l-5 5H7z' }],
  ['path', { d: 'M16 21v-5h5' }],
]

/**
 * Sticky notes.
 */
export const StickyNotes = createAnimatedIcon({ name: 'StickyNotes', iconNode, ...ownMotion })
