import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/parking-meter/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 6, y: 3, width: 12, height: 10, rx: 4 }],
  ['path', { d: 'M12 13v8' }],
  ['path', { d: 'M8 21h8' }],
  ['path', { d: 'M12 8l2-2' }],
]

/**
 * A parking meter.
 */
export const ParkingMeter = createAnimatedIcon({ name: 'ParkingMeter', iconNode, ...ownMotion })
