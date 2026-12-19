import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/cross/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [['path', { d: 'M9 3h6v6h6v6h-6v6H9v-6H3V9h6z' }]]

/**
 * A cross.
 */
export const Cross = createAnimatedIcon({ name: 'Cross', iconNode, ...ownMotion })
