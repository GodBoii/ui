import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/triangle-right/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [['path', { d: 'M6 4v16l13-8z' }]]

/**
 * A triangle pointing right.
 */
export const TriangleRight = createAnimatedIcon({ name: 'TriangleRight', iconNode, ...ownMotion })
