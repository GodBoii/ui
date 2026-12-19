import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/leafy-green/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 21c3-3 6-5 9-6' }],
  ['path', { d: 'M12 15c4-2 7-6 7-12-5 0-9 3-10 7-1 3-1 4 3 5z' }],
  ['path', { d: 'M7 17c-3 0-4-3-3-7 3 0 6 1 6 4' }],
]

/**
 * Leafy greens.
 */
export const LeafyGreen = createAnimatedIcon({ name: 'LeafyGreen', iconNode, ...ownMotion })
