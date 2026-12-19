import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/birdhouse/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 10l9-7 9 7' }],
  ['path', { d: 'M6 8v12a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V8' }],
  ['path', { d: 'M12 17v4' }],
  ['circle', { cx: 12, cy: 12, r: 2 }],
]

/**
 * A birdhouse.
 */
export const Birdhouse = createAnimatedIcon({ name: 'Birdhouse', iconNode, ...ownMotion })
