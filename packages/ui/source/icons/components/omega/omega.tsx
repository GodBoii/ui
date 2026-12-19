import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/omega/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [['path', { d: 'M3 20h4.5v-1.5a7 7 0 1 1 9 0V20H21' }]]

/**
 * The letter omega.
 */
export const Omega = createAnimatedIcon({ name: 'Omega', iconNode, ...ownMotion })
