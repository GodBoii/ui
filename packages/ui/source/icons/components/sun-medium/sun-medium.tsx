import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/sun-medium/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 4 }],
  ['path', { d: 'M12 4v1' }],
  ['path', { d: 'M12 19v1' }],
  ['path', { d: 'M4 12h1' }],
  ['path', { d: 'M19 12h1' }],
  ['path', { d: 'm6.3 6.3.7.7' }],
  ['path', { d: 'm17 17 .7.7' }],
  ['path', { d: 'm6.3 17.7.7-.7' }],
  ['path', { d: 'm17 7 .7-.7' }],
]

/**
 * A mild sun.
 */
export const SunMedium = createAnimatedIcon({ name: 'SunMedium', iconNode, ...ownMotion })
