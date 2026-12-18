import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/car-battery/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 7, width: 18, height: 13, rx: 2 }],
  ['path', { d: 'M7 7V4M17 7V4' }],
  ['path', { d: 'M6 13h3M7.5 11.5v3' }],
  ['path', { d: 'M15 13h3' }],
]

/**
 * A car battery.
 */
export const CarBattery = createAnimatedIcon({ name: 'CarBattery', iconNode, ...ownMotion })
