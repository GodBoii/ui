import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/spline-pointer/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M9.5 7.5L16.5 11.5L13.25 12.4L12 15.5z' }],
  ['path', { d: 'M5 17c0-6 6-12 12-12' }],
  ['circle', { cx: 5, cy: 19, r: 2 }],
]

/**
 * Edits a curve.
 */
export const SplinePointer = createAnimatedIcon({ name: 'SplinePointer', iconNode, ...ownMotion })
