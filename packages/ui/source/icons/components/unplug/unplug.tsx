import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/unplug/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M19 5l3-3M2 22l3-3' }],
  ['path', { d: 'M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4z' }],
  ['path', { d: 'M7.5 13.5 10 11M10.5 16.5 13 14' }],
  ['path', { d: 'M12 6l6 6 2.3-2.3a2.4 2.4 0 0 0 0-3.4l-2.6-2.6a2.4 2.4 0 0 0-3.4 0z' }],
]

/**
 * Unplugs.
 */
export const Unplug = createAnimatedIcon({ name: 'Unplug', iconNode, ...ownMotion })
