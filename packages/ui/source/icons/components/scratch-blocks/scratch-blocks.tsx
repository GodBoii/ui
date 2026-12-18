import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/scratch-blocks/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 4h7l1 1h2l1-1h7v6h-7l-1 1h-2l-1-1H3z' }],
  ['path', { d: 'M3 14h7l1 1h2l1-1h4v6H3z' }],
]

/**
 * Code blocks.
 */
export const ScratchBlocks = createAnimatedIcon({ name: 'ScratchBlocks', iconNode, ...ownMotion })
