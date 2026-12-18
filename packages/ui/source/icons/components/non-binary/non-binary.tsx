import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/non-binary/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 15, r: 6 }],
  ['path', { d: 'M12 9V2' }],
  ['path', { d: 'M9 3.5l6 3M15 3.5l-6 3' }],
]

/**
 * The non-binary symbol.
 */
export const NonBinary = createAnimatedIcon({ name: 'NonBinary', iconNode, ...ownMotion })
