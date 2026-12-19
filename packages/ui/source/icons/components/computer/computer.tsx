import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/computer/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 12, rx: 2 }],
  ['path', { d: 'M7 21h10' }],
  ['path', { d: 'M12 15v6' }],
  ['path', { d: 'M7 11h10' }],
]

/**
 * A desktop computer.
 */
export const Computer = createAnimatedIcon({ name: 'Computer', iconNode, ...ownMotion })
