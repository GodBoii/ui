import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/component/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 2l3 3-3 3-3-3z' }],
  ['path', { d: 'M12 16l3 3-3 3-3-3z' }],
  ['path', { d: 'M5 9l3 3-3 3-3-3z' }],
  ['path', { d: 'M19 9l3 3-3 3-3-3z' }],
]

/**
 * A component.
 */
export const Component = createAnimatedIcon({ name: 'Component', iconNode, ...ownMotion })
