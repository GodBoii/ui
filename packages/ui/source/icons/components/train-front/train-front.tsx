import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/train-front/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 5, y: 3, width: 14, height: 15, rx: 5 }],
  ['path', { d: 'M5 11h14' }],
  ['path', { d: 'M9 14.5h.01M15 14.5h.01' }],
  ['path', { d: 'M8 18l-2 3M16 18l2 3' }],
]

/**
 * The front of a train.
 */
export const TrainFront = createAnimatedIcon({ name: 'TrainFront', iconNode, ...ownMotion })
