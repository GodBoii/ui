import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/chocolate-bar/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 5, y: 3, width: 14, height: 18, rx: 2 }],
  ['path', { d: 'M5 9h14M5 15h14' }],
  ['path', { d: 'M12 3v18' }],
]

/**
 * A chocolate bar.
 */
export const ChocolateBar = createAnimatedIcon({ name: 'ChocolateBar', iconNode, ...ownMotion })
