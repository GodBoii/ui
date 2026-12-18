import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/antenna/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 9v12' }],
  ['path', { d: 'M8 21h8' }],
  ['path', { d: 'M5 4l7 5 7-5' }],
  ['path', { d: 'M7 9l5 3 5-3' }],
]

/**
 * An antenna.
 */
export const Antenna = createAnimatedIcon({ name: 'Antenna', iconNode, ...ownMotion })
