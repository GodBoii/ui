import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/milestone/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 13v8' }],
  ['path', { d: 'M4 4h13l3 4.5-3 4.5H4z' }],
  ['path', { d: 'M12 4V2' }],
]

/**
 * A milestone sign.
 */
export const Milestone = createAnimatedIcon({ name: 'Milestone', iconNode, ...ownMotion })
