import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/list-clock/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 6h16' }],
  ['path', { d: 'M3 12h7' }],
  ['path', { d: 'M3 18h6' }],
  ['path', { d: 'M16.5 14v2l1.5 1' }],
  ['circle', { cx: 16.5, cy: 16, r: 4.5 }],
]

/**
 * A list of recent items.
 */
export const ListClock = createAnimatedIcon({ name: 'ListClock', iconNode, ...ownMotion })
