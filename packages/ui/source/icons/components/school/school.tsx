import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/school/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 21V11l8-5 8 5v10' }],
  ['path', { d: 'M2 21h20' }],
  ['path', { d: 'M10 21v-4h4v4' }],
  ['path', { d: 'M12 6V2h3' }],
  ['circle', { cx: 12, cy: 11, r: 2 }],
]

/**
 * A school.
 */
export const School = createAnimatedIcon({ name: 'School', iconNode, ...ownMotion })
