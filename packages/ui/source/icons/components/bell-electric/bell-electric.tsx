import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/bell-electric/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 13, cy: 10, r: 6 }],
  ['circle', { cx: 13, cy: 10, r: 2 }],
  ['path', { d: 'M7 10H4v10' }],
  ['path', { d: 'M9 18h8' }],
  ['path', { d: 'M13 16v2' }],
]

/**
 * An electric bell.
 */
export const BellElectric = createAnimatedIcon({ name: 'BellElectric', iconNode, ...ownMotion })
