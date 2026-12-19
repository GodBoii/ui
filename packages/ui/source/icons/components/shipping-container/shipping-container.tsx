import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/shipping-container/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 6, width: 20, height: 12, rx: 1 }],
  ['path', { d: 'M6 9v6M10 9v6M14 9v6M18 9v6' }],
]

/**
 * A shipping container.
 */
export const ShippingContainer = createAnimatedIcon({
  name: 'ShippingContainer',
  iconNode,
  ...ownMotion,
})
