import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/card-sim/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M15 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7z' }],
  ['path', { d: 'M12 11v7' }],
  ['rect', { x: 8, y: 11, width: 8, height: 7, rx: 1 }],
]

/**
 * A SIM card.
 */
export const CardSim = createAnimatedIcon({ name: 'CardSim', iconNode, ...ownMotion })
