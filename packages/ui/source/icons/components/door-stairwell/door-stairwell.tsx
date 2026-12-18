import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/door-stairwell/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 21h18' }],
  ['path', { d: 'M5 21V4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v17' }],
  ['path', { d: 'M8 17h3v-3h3v-3h3' }],
]

/**
 * A stairwell door.
 */
export const DoorStairwell = createAnimatedIcon({ name: 'DoorStairwell', iconNode, ...ownMotion })
