import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/cannabis-off/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 21v-6' }],
  ['path', { d: 'M12 15c-2-3-2-8 0-12 2 4 2 9 0 12z' }],
  ['path', { d: 'M12 15c-3-1-6-3-8-7 4 0 7 3 8 7z' }],
  ['path', { d: 'M12 15c3-1 6-3 8-7-4 0-7 3-8 7z' }],
  ['path', { d: 'M2 2l20 20' }],
]

/**
 * No cannabis.
 */
export const CannabisOff = createAnimatedIcon({ name: 'CannabisOff', iconNode, ...ownMotion })
