import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/moped/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 6, cy: 18, r: 2.5 }],
  ['circle', { cx: 18, cy: 18, r: 2.5 }],
  ['path', { d: 'M8.5 18h7' }],
  ['path', { d: 'M15 6h2l2 9.5' }],
  ['path', { d: 'M4 14h8l2 4' }],
  ['path', { d: 'M4 14a4 4 0 0 1 4-3h3' }],
]

/**
 * A moped.
 */
export const Moped = createAnimatedIcon({ name: 'Moped', iconNode, ...ownMotion })
