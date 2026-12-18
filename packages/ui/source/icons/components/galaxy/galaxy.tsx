import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/galaxy/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 2 }],
  ['path', { d: 'M12 10c3-5 9-3 8 2' }],
  ['path', { d: 'M14 12c5 3 3 9-2 8' }],
  ['path', { d: 'M12 14c-3 5-9 3-8-2' }],
  ['path', { d: 'M10 12c-5-3-3-9 2-8' }],
]

/**
 * A galaxy.
 */
export const Galaxy = createAnimatedIcon({ name: 'Galaxy', iconNode, ...ownMotion })
