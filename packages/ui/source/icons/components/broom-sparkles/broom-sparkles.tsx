import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/broom-sparkles/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M15 9l6-6' }],
  ['path', { d: 'M8 9l7 7' }],
  ['path', { d: 'M8 9c-2.5 1-5 4-5 7 0 1.5 1 3 1.5 4 3 0 5.5-2 7.5-4.5' }],
  ['path', { d: 'M5 3v4M3 5h4' }],
]

/**
 * Cleans up.
 */
export const BroomSparkles = createAnimatedIcon({ name: 'BroomSparkles', iconNode, ...ownMotion })
