import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/radical/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [['path', { d: 'M3 12h3l3 7 5-15h7' }]]

/**
 * A square root.
 */
export const Radical = createAnimatedIcon({ name: 'Radical', iconNode, ...ownMotion })
