import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/egg-fried/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7 4c3-2 8-1 10 2s5 5 3 9-6 6-10 5-8-3-8-7 2-7 5-9z' }],
  ['circle', { cx: 12, cy: 12, r: 3 }],
]

/**
 * A fried egg.
 */
export const EggFried = createAnimatedIcon({ name: 'EggFried', iconNode, ...ownMotion })
