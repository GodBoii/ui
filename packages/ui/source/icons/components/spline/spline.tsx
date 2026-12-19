import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/spline/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 5, cy: 19, r: 2 }],
  ['circle', { cx: 19, cy: 5, r: 2 }],
  ['path', { d: 'M5 17c0-6 6-12 12-12' }],
]

/**
 * A curve between points.
 */
export const Spline = createAnimatedIcon({ name: 'Spline', iconNode, ...ownMotion })
