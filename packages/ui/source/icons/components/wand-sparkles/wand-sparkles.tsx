import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/wand-sparkles/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 20L14 10' }],
  ['path', { d: 'M12 8l4 4' }],
  ['path', { d: 'M17 3v4M15 5h4' }],
  ['path', { d: 'M20 11v2M19 12h2' }],
  ['path', { d: 'M8 4v2M7 5h2' }],
]

/**
 * A magic wand with sparkles.
 */
export const WandSparkles = createAnimatedIcon({ name: 'WandSparkles', iconNode, ...ownMotion })
