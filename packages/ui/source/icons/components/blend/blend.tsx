import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/blend/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 9, cy: 9, r: 6 }],
  ['circle', { cx: 15, cy: 15, r: 6 }],
]

/**
 * Two shapes that blend.
 */
export const Blend = createAnimatedIcon({ name: 'Blend', iconNode, ...ownMotion })
