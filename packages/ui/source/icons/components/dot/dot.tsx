import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/dot/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [['circle', { cx: 12, cy: 12, r: 1.5 }]]

/**
 * A single point.
 */
export const Dot = createAnimatedIcon({ name: 'Dot', iconNode, ...ownMotion })
