import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/rotate-ccw-key/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 12a8 8 0 1 0 2.5-5.8' }],
  ['path', { d: 'M4 4v4.5h4.5' }],
  ['path', { d: 'M11.88 12.12L14.4 9.6' }],
  ['path', { d: 'M13.5 10.5L14.4 11.4' }],
  ['circle', { cx: 10.8, cy: 13.2, r: 1.5 }],
]

/**
 * Renews a key.
 */
export const RotateCcwKey = createAnimatedIcon({ name: 'RotateCcwKey', iconNode, ...ownMotion })
