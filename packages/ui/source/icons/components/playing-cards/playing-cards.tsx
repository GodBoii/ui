import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/playing-cards/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 8, y: 3, width: 13, height: 18, rx: 2 }],
  ['path', { d: 'M5 5L3 6l3 15 2-.5' }],
  ['path', { d: 'M14.5 9c1 2 2.5 3 2.5 4.5a2.5 2.5 0 0 1-5 0c0-1.5 1.5-2.5 2.5-4.5z' }],
]

/**
 * Playing cards.
 */
export const PlayingCards = createAnimatedIcon({ name: 'PlayingCards', iconNode, ...ownMotion })
