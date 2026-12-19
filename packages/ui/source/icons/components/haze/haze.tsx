import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/haze/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3v2M5 6l1.5 1.5M19 6l-1.5 1.5' }],
  ['path', { d: 'M6 13a6 6 0 0 1 12 0' }],
  ['path', { d: 'M3 17h18M5 21h14' }],
]

/**
 * Haze.
 */
export const Haze = createAnimatedIcon({ name: 'Haze', iconNode, ...ownMotion })
