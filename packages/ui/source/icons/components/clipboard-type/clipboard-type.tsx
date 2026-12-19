import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/clipboard-type/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2' }],
  ['path', { d: 'M9.9 11.6L14.1 11.6' }],
  ['path', { d: 'M12 11.6L12 16.4' }],
  ['rect', { x: 9, y: 3, width: 6, height: 4, rx: 1 }],
]

/**
 * Pastes text.
 */
export const ClipboardType = createAnimatedIcon({ name: 'ClipboardType', iconNode, ...ownMotion })
