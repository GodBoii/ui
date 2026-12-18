import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/ball-wave/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 7, r: 4 }],
  ['path', { d: 'M2 17c2-2 4-2 5 0s3 2 5 0 3-2 5 0 3 2 5 0' }],
  ['path', { d: 'M2 21c2-2 4-2 5 0s3 2 5 0 3-2 5 0 3 2 5 0' }],
]

/**
 * A ball on a wave.
 */
export const BallWave = createAnimatedIcon({ name: 'BallWave', iconNode, ...ownMotion })
