import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/pencil-sparkles/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 20l1-4.5L14.5 6a2.1 2.1 0 0 1 3 3L8 18.5z' }],
  ['path', { d: 'M13 7.5l3 3' }],
  ['path', { d: 'M19 2v4M17 4h4' }],
  ['path', { d: 'M5 3v2M4 4h2' }],
]

/**
 * A pencil with sparkles.
 */
export const PencilSparkles = createAnimatedIcon({ name: 'PencilSparkles', iconNode, ...ownMotion })
