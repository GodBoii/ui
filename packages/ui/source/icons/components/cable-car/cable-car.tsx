import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/cable-car/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M2 4l20 3' }],
  ['path', { d: 'M12 5.5V9' }],
  ['path', { d: 'M5 14h14' }],
  ['path', { d: 'M12 9v5' }],
  ['rect', { x: 5, y: 9, width: 14, height: 11, rx: 2 }],
]

/**
 * A cable car.
 */
export const CableCar = createAnimatedIcon({ name: 'CableCar', iconNode, ...ownMotion })
