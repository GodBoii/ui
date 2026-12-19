import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/mouse-right/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 6, y: 3, width: 12, height: 18, rx: 6 }],
  ['path', { d: 'M6 10h12' }],
  ['path', { d: 'M12 3v7' }],
  ['path', { d: 'M15 5.5v2' }],
]

/**
 * The right mouse button.
 */
export const MouseRight = createAnimatedIcon({ name: 'MouseRight', iconNode, ...ownMotion })
