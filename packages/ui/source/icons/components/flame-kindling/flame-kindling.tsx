import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/flame-kindling/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 15a4 4 0 0 1-4-4c0-3 3-4 4-8 3 2 4 5 4 8a4 4 0 0 1-4 4z' }],
  ['path', { d: 'M4 21l16-4M20 21L4 17' }],
]

/**
 * A fire on logs.
 */
export const FlameKindling = createAnimatedIcon({ name: 'FlameKindling', iconNode, ...ownMotion })
