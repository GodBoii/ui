import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/globe-lock/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 21a9 9 0 1 1 9-9' }],
  ['path', { d: 'M3 12h12' }],
  ['path', { d: 'M12 3c3 2.5 4 5.5 4 9' }],
  ['path', { d: 'M12 21c-3-2.5-4-5.5-4-9s1-6.5 4-9' }],
  ['path', { d: 'M16.5 17v-1a1.5 1.5 0 0 1 3 0v1' }],
  ['rect', { x: 15.5, y: 17, width: 5, height: 4, rx: 1 }],
]

/**
 * A secure site.
 */
export const GlobeLock = createAnimatedIcon({ name: 'GlobeLock', iconNode, ...ownMotion })
