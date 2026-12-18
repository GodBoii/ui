import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/spotlight/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 5l5 3-2 4-5-3z' }],
  ['path', { d: 'M10 8l11 6' }],
  ['path', { d: 'M8 12l11 6' }],
  ['path', { d: 'M7 12v9' }],
]

/**
 * A spotlight.
 */
export const Spotlight = createAnimatedIcon({ name: 'Spotlight', iconNode, ...ownMotion })
