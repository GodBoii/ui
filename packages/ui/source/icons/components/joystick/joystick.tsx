import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/joystick/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 15, width: 18, height: 6, rx: 2 }],
  ['path', { d: 'M12 15V9' }],
  ['path', { d: 'M7 18h.01' }],
  ['circle', { cx: 12, cy: 6, r: 3 }],
]

/**
 * A joystick.
 */
export const Joystick = createAnimatedIcon({ name: 'Joystick', iconNode, ...ownMotion })
