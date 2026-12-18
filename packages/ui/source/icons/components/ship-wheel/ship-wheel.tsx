import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/ship-wheel/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 7 }],
  ['circle', { cx: 12, cy: 12, r: 2 }],
  ['path', { d: 'M12 2v8M12 14v8M2 12h8M14 12h8' }],
]

/**
 * A ship wheel.
 */
export const ShipWheel = createAnimatedIcon({ name: 'ShipWheel', iconNode, ...ownMotion })
