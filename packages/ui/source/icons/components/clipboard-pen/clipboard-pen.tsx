import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/clipboard-pen/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2' }],
  ['path', { d: 'M11.5 19L12 16.5L17 11.5A1.4 1.4 0 0 1 19 13.5L14 18.5z' }],
  ['rect', { x: 9, y: 3, width: 6, height: 4, rx: 1 }],
]

/**
 * Fills in a form.
 */
export const ClipboardPen = createAnimatedIcon({ name: 'ClipboardPen', iconNode, ...ownMotion })
