import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/door-closed-locked/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 21h18' }],
  ['path', { d: 'M6 21V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17' }],
  ['path', { d: 'M12 12v-1a1.5 1.5 0 0 1 3 0v1' }],
  ['rect', { x: 11, y: 12, width: 5, height: 4, rx: 1 }],
]

/**
 * A locked door.
 */
export const DoorClosedLocked = createAnimatedIcon({
  name: 'DoorClosedLocked',
  iconNode,
  ...ownMotion,
})
