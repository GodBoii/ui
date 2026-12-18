import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/globe-off/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M3 12h18' }],
  ['path', { d: 'M12 3c3 2.5 4 5.5 4 9s-1 6.5-4 9c-3-2.5-4-5.5-4-9s1-6.5 4-9z' }],
  ['path', { d: 'M4 4l16 16' }],
]

/**
 * Offline.
 */
export const GlobeOff = createAnimatedIcon({ name: 'GlobeOff', iconNode, ...ownMotion })
