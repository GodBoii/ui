import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/zodiac-pisces/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M6 3c3 3 3 15 0 18' }],
  ['path', { d: 'M18 3c-3 3-3 15 0 18' }],
  ['path', { d: 'M4 12h16' }],
]

/**
 * The fish, sign of the zodiac.
 */
export const ZodiacPisces = createAnimatedIcon({ name: 'ZodiacPisces', iconNode, ...ownMotion })
