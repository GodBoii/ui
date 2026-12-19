import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/tablet-smartphone/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 3, width: 14, height: 18, rx: 2 }],
  ['rect', { x: 16, y: 9, width: 6, height: 12, rx: 1.5 }],
  ['path', { d: 'M9 18h.01' }],
]

/**
 * A tablet and a phone.
 */
export const TabletSmartphone = createAnimatedIcon({
  name: 'TabletSmartphone',
  iconNode,
  ...ownMotion,
})
