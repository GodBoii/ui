import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/touchpad-off/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 4, width: 20, height: 16, rx: 2 }],
  ['path', { d: 'M2 14h20' }],
  ['path', { d: 'M12 14v6' }],
  ['path', { d: 'M2 2l20 20' }],
]

/**
 * Touchpad turned off.
 */
export const TouchpadOff = createAnimatedIcon({ name: 'TouchpadOff', iconNode, ...ownMotion })
