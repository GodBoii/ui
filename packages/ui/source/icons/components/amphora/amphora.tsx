import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/amphora/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M10 3h4' }],
  ['path', { d: 'M10 3v3c-3 1-5 4-5 8s2 7 4 8h6c2-1 4-4 4-8s-2-7-5-8V3' }],
  ['path', { d: 'M8 8H6a2 2 0 0 0 0 4h1' }],
  ['path', { d: 'M16 8h2a2 2 0 0 1 0 4h-1' }],
]

/**
 * An ancient jar.
 */
export const Amphora = createAnimatedIcon({ name: 'Amphora', iconNode, ...ownMotion })
