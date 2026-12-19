import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/train-track/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7 21L10 3M17 21L14 3' }],
  ['path', { d: 'M5 17h14M6 12h12M7.5 7h9' }],
]

/**
 * A train track.
 */
export const TrainTrack = createAnimatedIcon({ name: 'TrainTrack', iconNode, ...ownMotion })
