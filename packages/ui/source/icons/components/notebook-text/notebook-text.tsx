import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/notebook-text/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 6, y: 3, width: 13, height: 18, rx: 1 }],
  ['path', { d: 'M3 7h3M3 12h3M3 17h3' }],
  ['path', { d: 'M10 3v18' }],
  ['path', { d: 'M13 8h3M13 12h3' }],
]

/**
 * A notebook with text.
 */
export const NotebookText = createAnimatedIcon({ name: 'NotebookText', iconNode, ...ownMotion })
