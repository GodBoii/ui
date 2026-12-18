import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/zodiac-libra/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 20h16' }],
  ['path', { d: 'M4 15h4a4 4 0 1 1 8 0h4' }],
]

/**
 * The scales, sign of the zodiac.
 */
export const ZodiacLibra = createAnimatedIcon({ name: 'ZodiacLibra', iconNode, ...ownMotion })
