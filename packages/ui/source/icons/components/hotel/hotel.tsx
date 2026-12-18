import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/hotel/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 4, y: 3, width: 16, height: 18, rx: 2 }],
  ['path', { d: 'M10 21v-4h4v4' }],
  ['path', { d: 'M9 7h.01M15 7h.01M9 11h.01M15 11h.01' }],
  ['path', { d: 'M2 21h20' }],
]

/**
 * A hotel.
 */
export const Hotel = createAnimatedIcon({ name: 'Hotel', iconNode, ...ownMotion })
