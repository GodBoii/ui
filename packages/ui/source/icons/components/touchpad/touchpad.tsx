import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/touchpad/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 4, width: 20, height: 16, rx: 2 }],
  ['path', { d: 'M2 14h20' }],
  ['path', { d: 'M12 14v6' }],
]

/**
 * A touchpad.
 */
export const Touchpad = createAnimatedIcon({ name: 'Touchpad', iconNode, ...ownMotion })
