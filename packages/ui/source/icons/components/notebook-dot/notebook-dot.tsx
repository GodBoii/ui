import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/notebook-dot/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 6, y: 3, width: 13, height: 18, rx: 1 }],
  ['path', { d: 'M3 7h3M3 12h3M3 17h3' }],
  ['path', { d: 'M10 3v18' }],
  ['circle', { cx: 18, cy: 4, r: 2.5 }],
]

/**
 * A notebook with news.
 */
export const NotebookDot = createAnimatedIcon({ name: 'NotebookDot', iconNode, ...ownMotion })
