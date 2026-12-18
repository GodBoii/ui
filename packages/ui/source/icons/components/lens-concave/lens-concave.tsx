import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/lens-concave/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [['path', { d: 'M7 3h10c-2 3-2 15 0 18H7c2-3 2-15 0-18z' }]]

/**
 * A concave lens.
 */
export const LensConcave = createAnimatedIcon({ name: 'LensConcave', iconNode, ...ownMotion })
