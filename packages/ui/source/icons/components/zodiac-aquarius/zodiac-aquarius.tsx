import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/zodiac-aquarius/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 10l3-3 3 3 3-3 3 3 3-3 3 3' }],
  ['path', { d: 'M3 17l3-3 3 3 3-3 3 3 3-3 3 3' }],
]

/**
 * The water bearer, sign of the zodiac.
 */
export const ZodiacAquarius = createAnimatedIcon({ name: 'ZodiacAquarius', iconNode, ...ownMotion })
