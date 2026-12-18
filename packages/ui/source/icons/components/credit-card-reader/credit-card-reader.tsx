import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/credit-card-reader/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 5, y: 2, width: 14, height: 20, rx: 2 }],
  ['rect', { x: 8, y: 5, width: 8, height: 5, rx: 1 }],
  ['path', { d: 'M9 14h.01M12 14h.01M15 14h.01M9 17h.01M12 17h.01M15 17h.01' }],
]

/**
 * A card reader.
 */
export const CreditCardReader = createAnimatedIcon({
  name: 'CreditCardReader',
  iconNode,
  ...ownMotion,
})
