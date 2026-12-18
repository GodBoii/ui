import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/dices/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 9, width: 11, height: 11, rx: 2 }],
  ['path', { d: 'M12 3h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-3' }],
  ['path', { d: 'M6 13h.01M9 16h.01' }],
  ['path', { d: 'M17 7h.01' }],
]

/**
 * A pair of dice.
 */
export const Dices = createAnimatedIcon({ name: 'Dices', iconNode, ...ownMotion })
