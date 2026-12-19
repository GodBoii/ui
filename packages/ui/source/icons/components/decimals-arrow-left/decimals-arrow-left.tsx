import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/decimals-arrow-left/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 7h.01' }],
  ['path', { d: 'M21 17H9' }],
  ['path', { d: 'M12 14l-3 3 3 3' }],
  ['rect', { x: 6, y: 3, width: 5, height: 8, rx: 2.5 }],
]

/**
 * Shows fewer decimals.
 */
export const DecimalsArrowLeft = createAnimatedIcon({
  name: 'DecimalsArrowLeft',
  iconNode,
  ...ownMotion,
})
