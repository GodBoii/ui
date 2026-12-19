import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/flower-2/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 7, r: 2 }],
  ['path', { d: 'M12 3a3 3 0 0 1 3 4 3 3 0 0 1-3 4 3 3 0 0 1-3-4 3 3 0 0 1 3-4z' }],
  ['path', { d: 'M12 11v10' }],
  ['path', { d: 'M12 17c-2 0-4-1-5-3 2 0 4 1 5 3z' }],
  ['path', { d: 'M12 15c2 0 4-1 5-3-2 0-4 1-5 3z' }],
]

/**
 * A flower.
 */
export const Flower2 = createAnimatedIcon({ name: 'Flower2', iconNode, ...ownMotion })
