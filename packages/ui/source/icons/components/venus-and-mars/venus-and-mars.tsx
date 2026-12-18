import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/venus-and-mars/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 8, cy: 10, r: 5 }],
  ['circle', { cx: 16, cy: 10, r: 5 }],
  ['path', { d: 'M8 15v7M5 19h6' }],
  ['path', { d: 'M19.5 6.5 22 4M19 2h3v3' }],
]

/**
 * Female and male symbols.
 */
export const VenusAndMars = createAnimatedIcon({ name: 'VenusAndMars', iconNode, ...ownMotion })
