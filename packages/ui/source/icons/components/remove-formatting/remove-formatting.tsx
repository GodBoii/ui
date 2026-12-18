import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/remove-formatting/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 7V4h16v3' }],
  ['path', { d: 'M12 4l-3 16' }],
  ['path', { d: 'M7 20h5' }],
  ['path', { d: 'M15 14l6 6M21 14l-6 6' }],
]

/**
 * Removes formatting.
 */
export const RemoveFormatting = createAnimatedIcon({
  name: 'RemoveFormatting',
  iconNode,
  ...ownMotion,
})
