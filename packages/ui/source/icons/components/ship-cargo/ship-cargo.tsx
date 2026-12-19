import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/ship-cargo/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M2 15l2 5h16l3-5z' }],
  ['path', { d: 'M18 15V9' }],
  ['rect', { x: 5, y: 10, width: 5, height: 5, rx: 0.5 }],
  ['rect', { x: 10, y: 7, width: 5, height: 8, rx: 0.5 }],
]

/**
 * A cargo ship.
 */
export const ShipCargo = createAnimatedIcon({ name: 'ShipCargo', iconNode, ...ownMotion })
