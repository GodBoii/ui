import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/door-closed-cog/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 18, cy: 18, r: 1.6 }],
  ['path', { d: 'M18 16.4L18 14.96M18 19.6L18 21.04M16.4 18L14.96 18M19.6 18L21.04 18' }],
  ['path', { d: 'M3 21h9' }],
  ['path', { d: 'M6 21V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v8' }],
  ['path', { d: 'M14 12h.01' }],
]

/**
 * Door settings.
 */
export const DoorClosedCog = createAnimatedIcon({ name: 'DoorClosedCog', iconNode, ...ownMotion })
