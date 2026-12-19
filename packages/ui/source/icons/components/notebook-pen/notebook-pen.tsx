import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/notebook-pen/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M13 3H7a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1v-6' }],
  ['path', { d: 'M3 7h3M3 12h3M3 17h3' }],
  ['path', { d: 'M19.5 3.5a1.5 1.5 0 0 1 2 2L14 13l-3 1 1-3z' }],
]

/**
 * Writes in a notebook.
 */
export const NotebookPen = createAnimatedIcon({ name: 'NotebookPen', iconNode, ...ownMotion })
