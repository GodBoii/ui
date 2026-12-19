import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/waves-vertical/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7 2c-2 2-2 4 0 5s2 3 0 5-2 3 0 5 2 3 0 5' }],
  ['path', { d: 'M12 2c-2 2-2 4 0 5s2 3 0 5-2 3 0 5 2 3 0 5' }],
  ['path', { d: 'M17 2c-2 2-2 4 0 5s2 3 0 5-2 3 0 5 2 3 0 5' }],
]

/**
 * Vertical waves.
 */
export const WavesVertical = createAnimatedIcon({ name: 'WavesVertical', iconNode, ...ownMotion })
