import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/camcorder-off/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 8, width: 14, height: 11, rx: 2 }],
  ['path', { d: 'M16 12l5-3v9l-5-3' }],
  ['path', { d: 'M2 2l20 20' }],
  ['circle', { cx: 6, cy: 5, r: 2 }],
  ['circle', { cx: 12, cy: 5, r: 2 }],
]

/**
 * A camcorder that is off.
 */
export const CamcorderOff = createAnimatedIcon({ name: 'CamcorderOff', iconNode, ...ownMotion })
