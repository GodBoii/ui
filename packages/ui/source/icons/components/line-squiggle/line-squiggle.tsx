import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/line-squiggle/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [['path', { d: 'M3 14c2-4 3-6 5-6s2 8 4 8 2-8 4-8 3 2 5 6' }]]

/**
 * A wavy line.
 */
export const LineSquiggle = createAnimatedIcon({ name: 'LineSquiggle', iconNode, ...ownMotion })
