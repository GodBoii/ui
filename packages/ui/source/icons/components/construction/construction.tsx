import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/construction/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 6, width: 20, height: 8, rx: 1 }],
  ['path', { d: 'M6 6l4 8M12 6l4 8M18 6l3 6' }],
  ['path', { d: 'M5 14v6M19 14v6' }],
]

/**
 * Work in progress.
 */
export const Construction = createAnimatedIcon({ name: 'Construction', iconNode, ...ownMotion })
