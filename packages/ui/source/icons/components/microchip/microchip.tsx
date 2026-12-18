import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/microchip/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 6, y: 4, width: 12, height: 16, rx: 2 }],
  ['path', { d: 'M3 8h3M3 12h3M3 16h3M18 8h3M18 12h3M18 16h3' }],
  ['path', { d: 'M10 8h4v4h-4z' }],
]

/**
 * A microchip.
 */
export const Microchip = createAnimatedIcon({ name: 'Microchip', iconNode, ...ownMotion })
