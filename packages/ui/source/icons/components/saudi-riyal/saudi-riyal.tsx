import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/saudi-riyal/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M8 3v14l-4 2' }],
  ['path', { d: 'M14 3v16' }],
  ['path', { d: 'M4 11l16-4' }],
  ['path', { d: 'M4 15l16-4' }],
]

/**
 * The Saudi riyal.
 */
export const SaudiRiyal = createAnimatedIcon({ name: 'SaudiRiyal', iconNode, ...ownMotion })
