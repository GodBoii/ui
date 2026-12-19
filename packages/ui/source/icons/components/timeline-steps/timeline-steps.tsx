import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/timeline-steps/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3v18' }],
  ['path', { d: 'M14 6h6M4 12h6M14 18h6' }],
  ['circle', { cx: 12, cy: 6, r: 2 }],
  ['circle', { cx: 12, cy: 18, r: 2 }],
  ['circle', { cx: 12, cy: 12, r: 2 }],
]

/**
 * Steps over time.
 */
export const TimelineSteps = createAnimatedIcon({ name: 'TimelineSteps', iconNode, ...ownMotion })
