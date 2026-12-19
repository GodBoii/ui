import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/gamepad-directional/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M9 3h6v6h6v6h-6v6H9v-6H3V9h6z' }],
  ['path', { d: 'M12 7v.01M12 17v.01M7 12h.01M17 12h.01' }],
]

/**
 * A directional pad.
 */
export const GamepadDirectional = createAnimatedIcon({
  name: 'GamepadDirectional',
  iconNode,
  ...ownMotion,
})
