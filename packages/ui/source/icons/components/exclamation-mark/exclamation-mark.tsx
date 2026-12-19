import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/exclamation-mark/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 4v10' }],
  ['path', { d: 'M12 20h.01' }],
]

/**
 * An exclamation mark.
 */
export const ExclamationMark = createAnimatedIcon({
  name: 'ExclamationMark',
  iconNode,
  ...ownMotion,
})
