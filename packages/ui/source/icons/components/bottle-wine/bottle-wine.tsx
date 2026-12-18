import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/bottle-wine/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M10 3h4' }],
  ['path', { d: 'M10 3v5c-2 1-3 2-3 4v8a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-8c0-2-1-3-3-4V3' }],
  ['path', { d: 'M7 14h10' }],
]

/**
 * A wine bottle.
 */
export const BottleWine = createAnimatedIcon({ name: 'BottleWine', iconNode, ...ownMotion })
