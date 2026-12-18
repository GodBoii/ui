import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/headphone-off/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 17v-5a9 9 0 0 1 18 0v5' }],
  ['path', { d: 'M2 2l20 20' }],
  ['rect', { x: 3, y: 13, width: 4, height: 8, rx: 1 }],
  ['rect', { x: 17, y: 13, width: 4, height: 8, rx: 1 }],
]

/**
 * Headphones turned off.
 */
export const HeadphoneOff = createAnimatedIcon({ name: 'HeadphoneOff', iconNode, ...ownMotion })
