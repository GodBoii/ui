import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/playing-card/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 5, y: 2, width: 14, height: 20, rx: 2 }],
  ['path', { d: 'M12 9c1 2 3 3 3 5a3 3 0 0 1-6 0c0-2 2-3 3-5z' }],
]

/**
 * A playing card.
 */
export const PlayingCard = createAnimatedIcon({ name: 'PlayingCard', iconNode, ...ownMotion })
