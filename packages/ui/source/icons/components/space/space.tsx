import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/space/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [['path', { d: 'M22 17v1a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-1' }]]

/**
 * The space bar.
 */
export const Space = createAnimatedIcon({ name: 'Space', iconNode, ...ownMotion })
