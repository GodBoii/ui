import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/toothbrush-sparkles/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 20L14 10' }],
  ['path', { d: 'M12 6l6 6-2 2-6-6z' }],
  ['path', { d: 'M19 2v4M17 4h4' }],
]

/**
 * A clean toothbrush.
 */
export const ToothbrushSparkles = createAnimatedIcon({
  name: 'ToothbrushSparkles',
  iconNode,
  ...ownMotion,
})
