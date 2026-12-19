import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/spade/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3c4 4 8 7 8 10a4 4 0 0 1-8 1 4 4 0 0 1-8-1c0-3 4-6 8-10z' }],
  ['path', { d: 'M12 14v7' }],
  ['path', { d: 'M9 21h6' }],
]

/**
 * A spade, as on a card.
 */
export const Spade = createAnimatedIcon({ name: 'Spade', iconNode, ...ownMotion })
