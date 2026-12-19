import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/clipboard-pen-line/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2' }],
  ['path', { d: 'M11.5 17.5L12 15L17 10A1.4 1.4 0 0 1 19 12L14 17z' }],
  ['path', { d: 'M8 18h2' }],
  ['rect', { x: 9, y: 3, width: 6, height: 4, rx: 1 }],
]

/**
 * Signs a form.
 */
export const ClipboardPenLine = createAnimatedIcon({
  name: 'ClipboardPenLine',
  iconNode,
  ...ownMotion,
})
