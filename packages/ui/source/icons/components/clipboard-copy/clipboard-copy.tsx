import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/clipboard-copy/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-3' }],
  ['path', { d: 'M19 9v3' }],
  ['path', { d: 'M11 12h10' }],
  ['path', { d: 'M18 9l3 3-3 3' }],
  ['rect', { x: 9, y: 3, width: 6, height: 4, rx: 1 }],
]

/**
 * Copies to the clipboard.
 */
export const ClipboardCopy = createAnimatedIcon({ name: 'ClipboardCopy', iconNode, ...ownMotion })
