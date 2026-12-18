import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-small/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [['circle', { cx: 12, cy: 12, r: 5 }]]

/**
 * A small circle.
 */
export const CircleSmall = createAnimatedIcon({ name: 'CircleSmall', iconNode, ...ownMotion })
