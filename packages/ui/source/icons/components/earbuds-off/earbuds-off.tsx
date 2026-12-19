import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/earbuds-off/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M6 4a3 3 0 0 1 3 3v3a3 3 0 0 1-6 0V7a3 3 0 0 1 3-3z' }],
  ['path', { d: 'M6 13v7' }],
  ['path', { d: 'M18 4a3 3 0 0 1 3 3v3a3 3 0 0 1-6 0V7a3 3 0 0 1 3-3z' }],
  ['path', { d: 'M18 13v7' }],
  ['path', { d: 'M2 2l20 20' }],
]

/**
 * Earbuds that are off.
 */
export const EarbudsOff = createAnimatedIcon({ name: 'EarbudsOff', iconNode, ...ownMotion })
