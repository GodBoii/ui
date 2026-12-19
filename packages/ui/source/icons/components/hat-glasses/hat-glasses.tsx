import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/hat-glasses/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M2 11h20' }],
  ['path', { d: 'M5 11l2-7h10l2 7' }],
  ['path', { d: 'M10 17h4' }],
  ['circle', { cx: 7, cy: 17, r: 3 }],
  ['circle', { cx: 17, cy: 17, r: 3 }],
]

/**
 * A hat and glasses.
 */
export const HatGlasses = createAnimatedIcon({ name: 'HatGlasses', iconNode, ...ownMotion })
