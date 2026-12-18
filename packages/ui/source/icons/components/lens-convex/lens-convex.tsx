import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/lens-convex/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [['path', { d: 'M12 3c4 3 4 15 0 18-4-3-4-15 0-18z' }]]

/**
 * A convex lens.
 */
export const LensConvex = createAnimatedIcon({ name: 'LensConvex', iconNode, ...ownMotion })
