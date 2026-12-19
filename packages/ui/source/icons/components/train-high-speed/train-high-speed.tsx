import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/train-high-speed/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M2 17h17a3 3 0 0 0 0-6L13 6H2z' }],
  ['path', { d: 'M2 11h12' }],
  ['path', { d: 'M2 21h20' }],
  ['path', { d: 'M6 17v4M16 17v4' }],
]

/**
 * A high speed train.
 */
export const TrainHighSpeed = createAnimatedIcon({ name: 'TrainHighSpeed', iconNode, ...ownMotion })
