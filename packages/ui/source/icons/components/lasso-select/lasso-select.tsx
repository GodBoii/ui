import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/lasso-select/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M8.5 7.5L15.5 11.5L12.25 12.4L11 15.5z' }],
  ['path', { d: 'M7 13c-3-1-5-3-5-5 0-3 4-6 10-6s10 3 10 6c0 2-1 3-3 4' }],
  ['path', { d: 'M5 13a2 2 0 1 0 2 3' }],
]

/**
 * Selects with a lasso.
 */
export const LassoSelect = createAnimatedIcon({ name: 'LassoSelect', iconNode, ...ownMotion })
