import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/zodiac-aries/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 20V9' }],
  ['path', { d: 'M12 9c0-3-1.5-5-4-5S4 5.5 4 8' }],
  ['path', { d: 'M12 9c0-3 1.5-5 4-5s4 1.5 4 4' }],
]

/**
 * The ram, sign of the zodiac.
 */
export const ZodiacAries = createAnimatedIcon({ name: 'ZodiacAries', iconNode, ...ownMotion })
