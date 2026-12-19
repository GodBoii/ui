import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/zodiac-scorpio/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 5c1.5 0 2 1 2 2.5V17' }],
  ['path', { d: 'M6 8c0-2.5 4-2.5 4 0v9' }],
  ['path', { d: 'M10 8c0-2.5 4-2.5 4 0v9c0 1.5 1 2 2 2h4' }],
  ['path', { d: 'M18 17l2 2-2 2' }],
]

/**
 * The scorpion, sign of the zodiac.
 */
export const ZodiacScorpio = createAnimatedIcon({ name: 'ZodiacScorpio', iconNode, ...ownMotion })
