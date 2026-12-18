import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/elevator/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 4, y: 3, width: 16, height: 18, rx: 2 }],
  ['path', { d: 'M12 3v18' }],
  ['path', { d: 'M7 9l1.5-2 1.5 2' }],
  ['path', { d: 'M14 7l1.5 2 1.5-2' }],
]

/**
 * An elevator.
 */
export const Elevator = createAnimatedIcon({ name: 'Elevator', iconNode, ...ownMotion })
