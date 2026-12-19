import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/door-closed-package/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 21h18' }],
  ['path', { d: 'M6 21V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v8' }],
  ['path', { d: 'M10 12h.01' }],
  ['path', { d: 'M17 15v2' }],
  ['rect', { x: 13, y: 15, width: 8, height: 6, rx: 1 }],
]

/**
 * A parcel at the door.
 */
export const DoorClosedPackage = createAnimatedIcon({
  name: 'DoorClosedPackage',
  iconNode,
  ...ownMotion,
})
