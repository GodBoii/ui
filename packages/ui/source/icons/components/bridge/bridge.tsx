import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/bridge/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M2 9h20' }],
  ['path', { d: 'M2 17h20' }],
  ['path', { d: 'M2 17c4 0 6-4 10-4s6 4 10 4' }],
  ['path', { d: 'M6 9v5M12 9v4M18 9v5' }],
]

/**
 * A bridge.
 */
export const Bridge = createAnimatedIcon({ name: 'Bridge', iconNode, ...ownMotion })
