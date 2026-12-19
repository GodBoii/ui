import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/globe-clock/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 21a9 9 0 1 1 9-9' }],
  ['path', { d: 'M3 12h12' }],
  ['path', { d: 'M12 3c3 2.5 4 5.5 4 9' }],
  ['path', { d: 'M12 21c-3-2.5-4-5.5-4-9s1-6.5 4-9' }],
  ['path', { d: 'M18 16.5V18l1 1' }],
  ['circle', { cx: 18, cy: 18, r: 3.5 }],
]

/**
 * Time around the world.
 */
export const GlobeClock = createAnimatedIcon({ name: 'GlobeClock', iconNode, ...ownMotion })
