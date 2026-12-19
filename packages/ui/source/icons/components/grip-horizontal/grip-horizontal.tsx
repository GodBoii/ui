import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/grip-horizontal/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M6 9h.01M12 9h.01M18 9h.01' }],
  ['path', { d: 'M6 15h.01M12 15h.01M18 15h.01' }],
]

/**
 * A horizontal grip.
 */
export const GripHorizontal = createAnimatedIcon({ name: 'GripHorizontal', iconNode, ...ownMotion })
