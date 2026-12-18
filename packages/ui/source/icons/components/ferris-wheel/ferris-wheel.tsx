import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/ferris-wheel/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 10, r: 7 }],
  ['circle', { cx: 12, cy: 10, r: 2 }],
  ['path', { d: 'M12 3v5M12 12v5M5 10h5M14 10h5' }],
  ['path', { d: 'M9 21l3-4 3 4' }],
  ['path', { d: 'M7 21h10' }],
]

/**
 * A Ferris wheel.
 */
export const FerrisWheel = createAnimatedIcon({ name: 'FerrisWheel', iconNode, ...ownMotion })
