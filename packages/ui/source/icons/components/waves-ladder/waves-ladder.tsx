import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/waves-ladder/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7 3v12M17 3v12' }],
  ['path', { d: 'M7 7h10M7 11h10' }],
  ['path', { d: 'M2 19c2-2 4-2 5 0s3 2 5 0 3-2 5 0 3 2 5 0' }],
]

/**
 * A pool ladder.
 */
export const WavesLadder = createAnimatedIcon({ name: 'WavesLadder', iconNode, ...ownMotion })
