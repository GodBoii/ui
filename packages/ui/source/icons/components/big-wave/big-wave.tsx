import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/big-wave/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M2 20c4 0 6-2 6-6a6 6 0 0 1 12-1c-2-2-6-1-6 3 0 3 3 4 6 4h2' }],
]

/**
 * A big wave.
 */
export const BigWave = createAnimatedIcon({ name: 'BigWave', iconNode, ...ownMotion })
