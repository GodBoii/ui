import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/map-minus/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M21 12V3l-6 3-6-3-6 3v15l6-3 3 1.5' }],
  ['path', { d: 'M9 3v15' }],
  ['path', { d: 'M15 6v6' }],
  ['path', { d: 'M15 18L21 18' }],
]

/**
 * Removes a map.
 */
export const MapMinus = createAnimatedIcon({ name: 'MapMinus', iconNode, ...ownMotion })
