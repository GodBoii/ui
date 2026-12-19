import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/snail/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 18h15a3 3 0 0 0 3-3V8' }],
  ['path', { d: 'M11 12a2 2 0 0 1 2-2' }],
  ['path', { d: 'M19 8l-1-3M21 8l1-3' }],
  ['circle', { cx: 11, cy: 12, r: 5 }],
]

/**
 * A snail.
 */
export const Snail = createAnimatedIcon({ name: 'Snail', iconNode, ...ownMotion })
