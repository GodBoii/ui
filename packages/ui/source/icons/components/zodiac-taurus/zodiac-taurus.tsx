import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/zodiac-taurus/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 15, r: 5 }],
  ['path', { d: 'M5 4c0 3 3 6 7 6s7-3 7-6' }],
]

/**
 * The bull, sign of the zodiac.
 */
export const ZodiacTaurus = createAnimatedIcon({ name: 'ZodiacTaurus', iconNode, ...ownMotion })
