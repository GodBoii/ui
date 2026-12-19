import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/satellite/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 9, y: 9, width: 6, height: 6, rx: 1 }],
  ['rect', { x: 2, y: 2, width: 5, height: 5, rx: 1 }],
  ['rect', { x: 17, y: 17, width: 5, height: 5, rx: 1 }],
  ['path', { d: 'M9 9L5 5M15 15l4 4' }],
  ['path', { d: 'M16 4a4 4 0 0 1 4 4' }],
]

/**
 * A satellite.
 */
export const Satellite = createAnimatedIcon({ name: 'Satellite', iconNode, ...ownMotion })
