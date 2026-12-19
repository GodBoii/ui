import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/zodiac-virgo/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 5c1.5 0 2 1 2 2.5V18' }],
  ['path', { d: 'M6 8c0-2.5 4-2.5 4 0v10' }],
  ['path', { d: 'M10 8c0-2.5 4-2.5 4 0v7c0 2.5 2 4 5 4' }],
  ['path', { d: 'M14 14c2-2 6-2 6 .5S17 18 14 17' }],
]

/**
 * The maiden, sign of the zodiac.
 */
export const ZodiacVirgo = createAnimatedIcon({ name: 'ZodiacVirgo', iconNode, ...ownMotion })
