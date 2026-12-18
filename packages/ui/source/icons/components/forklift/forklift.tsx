import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/forklift/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 18V9h5l3 5v4' }],
  ['path', { d: 'M17 3v15h5' }],
  ['path', { d: 'M11 14h6' }],
  ['circle', { cx: 6, cy: 18, r: 2 }],
  ['circle', { cx: 13, cy: 18, r: 2 }],
]

/**
 * A forklift.
 */
export const Forklift = createAnimatedIcon({ name: 'Forklift', iconNode, ...ownMotion })
