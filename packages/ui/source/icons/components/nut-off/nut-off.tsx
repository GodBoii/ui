import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/nut-off/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 4c4 0 7 3 7 7 0 5-4 9-7 9s-7-4-7-9c0-4 3-7 7-7z' }],
  ['path', { d: 'M5 10h14' }],
  ['path', { d: 'M12 4V2' }],
  ['path', { d: 'M2 2l20 20' }],
]

/**
 * Nut free.
 */
export const NutOff = createAnimatedIcon({ name: 'NutOff', iconNode, ...ownMotion })
